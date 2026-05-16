import { compress } from "./compress.ts";

Deno.serve(function (req) {
	if (req.headers.get("upgrade") === "websocket") {
		const { response, socket } = Deno.upgradeWebSocket(req);

		let interval: number | null = null;

		socket.onopen = function () {
			interval = setInterval(async function () {
				const rawPayload = JSON.stringify({
					data: "this is a data ".repeat(1000),
				});
				console.log(rawPayload.length);
				socket.send(
					rawPayload.length < 1024
						? rawPayload
						: await compress(rawPayload),
				);
			}, 1_000);
		};
		socket.close = function () {
			if (interval) {
				clearInterval(interval);
			}
		};

		return response;
	} else {
		return new Response("Hello World");
	}
});
