import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";

import { createApp } from "./index.js";

test("GET /health returns ok", async () => {
  const server = createServer(createApp());

  await new Promise<void>((resolve) => server.listen(0, resolve));

  const address = server.address();

  if (!address || typeof address === "string") {
    throw new Error("Server address not available");
  }

  const response = await fetch(`http://127.0.0.1:${address.port}/health`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(data, { status: "ok" });

  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve()))
  );
});

