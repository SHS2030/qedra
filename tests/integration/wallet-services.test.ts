import { describe, it, expect } from "vitest";
import { startWalletServices } from "../../education/wallet-services.js";

describe("local wallet teaching services", () => {
  it("serves the Flutter HTTP contract on loopback and limits passport access", async () => {
    const demo = await startWalletServices("<p>Example</p>", [0, 0, 0]);
    try {
      const [before, after, passport] = demo.urls;
      expect(demo.urls).toHaveLength(3);
      for (const url of demo.urls)
        expect(new URL(url).hostname).toBe("127.0.0.1");
      for (const base of [before, after]) {
        const post = async (path: string, body: object) =>
          fetch(String(base) + path, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(body),
          });
        expect((await post("/reset", {})).status).toBe(200);
        expect(
          (await post("/seed", { wallets: { A: 10000, B: 5000 } })).status,
        ).toBe(200);
        const transfer = {
          requestId: "TX-001",
          sourceWalletId: "A",
          destinationWalletId: "B",
          amount: 1000,
        };
        expect(
          (
            await post("/transfer", {
              ...transfer,
              failureMode: "timeout-after-commit",
            })
          ).status,
        ).toBe(504);
        expect((await post("/transfer", transfer)).status).toBe(200);
        const n = base === before ? 2 : 1;
        expect(await (await fetch(String(base) + "/balances")).json()).toEqual({
          balances: { A: 10000 - 1000 * n, B: 5000 + 1000 * n },
        });
        const ledger: unknown = await (
          await fetch(String(base) + "/ledger?requestId=TX-001")
        ).json();
        expect(ledger).toMatchObject({
          entries: Array.from({ length: n }, () => [
            { requestId: "TX-001", walletId: "A", direction: "DEBIT" },
            { requestId: "TX-001", walletId: "B", direction: "CREDIT" },
          ]).flat(),
        });
      }
      const page = String(passport) + "/evidence/passport.html";
      expect(await (await fetch(page)).text()).toBe("<p>Example</p>");
      expect(
        (await fetch(page, { headers: { origin: "https://example.invalid" } }))
          .status,
      ).toBe(403);
      expect(
        (await fetch(String(passport) + "/evidence/passport.json")).status,
      ).toBe(404);
    } finally {
      await demo.close();
    }
    for (const url of demo.urls) await expect(fetch(url)).rejects.toThrow();
  });
});
