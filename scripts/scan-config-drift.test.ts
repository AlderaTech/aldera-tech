import { afterEach, describe, expect, it } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runConfigDriftScan } from "./scan-config-drift";

const temporaryDirectories: string[] = [];

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

function scan(example: string, template: string) {
  const directory = mkdtempSync(join(tmpdir(), "aldera-config-drift-"));
  temporaryDirectories.push(directory);
  const examplePath = join(directory, ".env.example");
  const templatePath = join(directory, "aldera.env.j2");
  writeFileSync(examplePath, example);
  writeFileSync(templatePath, template);

  const originalLog = console.log;
  console.log = () => {};
  try {
    return runConfigDriftScan({
      examplePath,
      templatePath,
      allowlist: new Set(),
    });
  } finally {
    console.log = originalLog;
  }
}

describe("deployment config drift scan", () => {
  it("tolerates retired seeder keys that remain only in the shared template", () => {
    const result = scan(
      "DATABASE_URL=postgresql://localhost/app\n",
      [
        "DATABASE_URL={{ vault_database_url }}",
        "SEED_ADMIN_EMAIL={{ legacy_seed_email }}",
        "SEED_ADMIN_PASSWORD={{ legacy_seed_password }}",
      ].join("\n")
    );

    expect(result.success).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("still detects a retired key reintroduced into the app contract", () => {
    const result = scan(
      "DATABASE_URL=postgresql://localhost/app\nSEED_ADMIN_EMAIL=admin@example.test\n",
      "DATABASE_URL={{ vault_database_url }}\n"
    );

    expect(result.success).toBe(false);
    expect(result.errors.join(" ")).toContain("SEED_ADMIN_EMAIL");
  });
});
