import Fastify, { type FastifyInstance } from "fastify";
import { createVulnerableWalletApi } from "../examples/vulnerable-wallet-api/src/index.js";
import { createWalletApi } from "../packages/core/src/index.js";

export const demoPorts = [3001, 3002, 4173] as const;
const host = "127.0.0.1";

/** Start disposable wallets and a single in-memory passport snapshot. */
export async function startWalletServices(
  html: string,
  ports: readonly [number, number, number] = demoPorts,
) {
  const passport = Fastify();
  passport.get("/evidence/passport.html", (_request, reply) =>
    reply
      .header("Cache-Control", "no-store")
      .header("X-Content-Type-Options", "nosniff")
      .header(
        "Content-Security-Policy",
        "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      )
      .type("text/html; charset=utf-8")
      .send(html),
  );
  const apps: FastifyInstance[] = [];
  const close = async () => {
    await Promise.all(apps.map((app) => app.close()));
  };
  try {
    apps.push(createVulnerableWalletApi());
    apps.push(createWalletApi());
    apps.push(passport);
    const urls: string[] = [];
    for (const [index, app] of apps.entries()) {
      app.addHook("onRequest", async (request, reply) => {
        if (
          request.headers.host !==
            host + ":" + String(request.socket.localPort) ||
          (request.headers.origin !== undefined &&
            request.headers.origin !== "http://" + request.headers.host)
        ) {
          return reply.code(403).send({ error: "LOCAL_ONLY" });
        }
      });
      const port = ports[index];
      if (port === undefined) throw new Error("Missing local demo port");
      urls.push(await app.listen({ host, port }));
    }
    return { urls, close };
  } catch (error) {
    await close();
    throw error;
  }
}
