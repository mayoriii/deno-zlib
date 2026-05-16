import { decompress } from "./compress.ts";

const socket = new WebSocket("ws://localhost:8000");
socket.binaryType = "arraybuffer";

socket.onmessage = async function (message) {
	const data = message.data instanceof ArrayBuffer
		? await decompress(message.data)
		: message.data;
	console.log({
		byteLength: message.data.byteLength,
		payloadLength: data.length,
	});
};
