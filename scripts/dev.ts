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

const child = spawn("bunx", ["@11ty/eleventy", "--serve", "--watch", `--port=${port}`], {
  cwd: process.cwd(),
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 1);
});
