const encoder = new TextEncoder();

export async function compress(text: string): Promise<Uint8Array> {
	const stream = new ReadableStream({
		start(controller) {
			controller.enqueue(encoder.encode(text));
			controller.close();
		},
	});
	const compressedStream = stream.pipeThrough(
		new CompressionStream("deflate") as unknown as ReadableWritablePair,
	);
	const response = new Response(compressedStream);
	return new Uint8Array(await response.arrayBuffer());
}

export async function decompress(buffer: ArrayBuffer): Promise<string> {
	const stream = new ReadableStream({
		start(controller) {
			controller.enqueue(new Uint8Array(buffer));
			controller.close();
		},
	});
	const decompressedStream = stream.pipeThrough(
		new DecompressionStream("deflate") as unknown as ReadableWritablePair,
	);
	const response = new Response(decompressedStream);
	return await response.text();
}
