import { readFile } from "node:fs/promises";
import { verifyPassportBundle } from "../packages/cli/src/passport.js";
import {
  parseAndVerifyPassport,
  renderPassportHtml,
} from "../packages/proof-passport/src/index.js";
import { startWalletServices } from "./wallet-services.js";

const report = await verifyPassportBundle(process.cwd());
if (report.status !== "VERIFIED") {
  console.error(
    "No verified passport. Preserve existing evidence and run pnpm demo in a clean checkout.",
  );
  process.exitCode = 30;
} else {
  const source = await readFile("evidence/passport.json", "utf8");
  const passport = parseAndVerifyPassport(JSON.parse(source) as unknown);
  if (passport.evidenceHash !== report.evidenceHash)
    throw new Error(
      "Passport changed during verification. Retry with a stable bundle.",
    );
  const html = renderPassportHtml(passport);
  const services = await startWalletServices(html);
  console.log("Synthetic wallets only. Press Ctrl+C to stop.");
  console.log("Vulnerable:", services.urls[0]);
  console.log("Corrected:", services.urls[1]);
  console.log(
    "Passport:",
    String(services.urls[2]) + "/evidence/passport.html",
  );
  const stop = () => {
    void services.close().catch(() => {
      process.exitCode = 1;
    });
  };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}
