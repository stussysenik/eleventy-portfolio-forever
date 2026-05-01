#!/usr/bin/env bun

import { rmSync } from "node:fs";
import { spawn } from "node:child_process";
import net from "node:net";

function parsePort(rawValue: string | undefined) {
  const fallbackPort = 3000;

  if (!rawValue) {
    return fallbackPort;
  }

  const parsed = Number.parseInt(rawValue, 10);
  if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 65535) {
    console.error(`Invalid PORT value: ${rawValue}`);
    process.exit(1);
  }

  return parsed;
}

function ensurePortIsAvailable(port: number) {
  const hosts = ["127.0.0.1", "::1"];

  function checkHost(host: string) {
    return new Promise<void>((resolve, reject) => {
      const socket = net.connect({ host, port });

      socket.setTimeout(250);

      socket.once("connect", () => {
        socket.destroy();
        reject(new Error(`Port ${port} is already in use on ${host}. Set PORT to a free port or stop the existing process.`));
      });

      socket.once("timeout", () => {
        socket.destroy();
        resolve();
      });

      socket.once("error", (error: NodeJS.ErrnoException) => {
        if (error.code === "ECONNREFUSED" || error.code === "EHOSTUNREACH" || error.code === "ENETUNREACH") {
          resolve();
          return;
        }

        if (error.code === "EAFNOSUPPORT") {
          resolve();
          return;
        }

        reject(error);
      });
    });
  }

  return Promise.all(hosts.map(checkHost)).then(() => undefined);
}

const port = parsePort(process.env.PORT);

try {
  await ensurePortIsAvailable(port);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

rmSync("_site", { recursive: true, force: true });

// Start Cloudflare Tunnel
console.log("\x1b[36m✦ Starting Cloudflare Tunnel...\x1b[0m");
const tunnel = spawn("cloudflared", ["tunnel", "--url", `http://localhost:${port}`]);
let tunnelUrlFound = false;

tunnel.on("error", (err) => {
  console.error("\x1b[31mFailed to start Cloudflare Tunnel:\x1b[0m", err.message);
});

tunnel.stderr.on("data", (data) => {
  const line = data.toString();
  // console.debug("Tunnel output:", line); // Debug: uncomment if needed
  if (tunnelUrlFound) return;
  const match = line.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
  if (match) {
    tunnelUrlFound = true;
    console.log("\n\x1b[36m\x1b[1m┌─────────────────────────────────────────────────────────────────┐\x1b[0m");
    console.log(`\x1b[36m\x1b[1m│  \x1b[35m\x1b[1m✦\x1b[0m\x1b[36m\x1b[1m CLOUDFLARE TUNNEL: \x1b[0m\x1b[33m\x1b[1m${match[0].padEnd(36)}\x1b[0m \x1b[36m\x1b[1m│\x1b[0m`);
    console.log("\x1b[36m\x1b[1m└─────────────────────────────────────────────────────────────────┘\x1b[0m\n");
  }
});

const child = spawn("bunx", ["@11ty/eleventy", "--serve", "--watch", `--port=${port}`], {
  cwd: process.cwd(),
  stdio: "inherit",
});

const cleanup = () => {
  tunnel.kill();
  child.kill();
};

process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);

child.on("exit", (code, signal) => {
  tunnel.kill();
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 1);
});
