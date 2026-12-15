import { loadEnvConfig } from "@next/env";
import { spawnSync } from "node:child_process";

const container = "aldera_tech_db";
const routerDatabase = "aldera_router";
const schemaRevision = "b6c89b69f39ea5d6f5fbcba2dcb6bb9b22ee0c0e";
const schemaFiles = [
  "init.sql",
  "migrations/001_initial_schema.sql",
  "migrations/002_account_binding.sql",
  "migrations/003_bot_cms_and_payment_settings.sql",
  "migrations/004_service_availability.sql",
  "seeds/001_initial_pricing.sql",
];
const schemaBaseUrl = `https://raw.githubusercontent.com/Alfian57/server-infrastructure/${schemaRevision}/roles/applications/aldera-router-setup/files`;

function runDocker(args: string[], input?: string): string {
  const result = spawnSync("docker", args, {
    encoding: "utf8",
    input,
    maxBuffer: 16 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(
      `Local router database setup failed: ${(result.stderr || result.stdout).trim().slice(-1000)}`
    );
  }
  return result.stdout.trim();
}

function query(database: string, sql: string, user: string): string {
  return runDocker([
    "exec",
    container,
    "psql",
    "-v",
    "ON_ERROR_STOP=1",
    "-U",
    user,
    "-d",
    database,
    "-t",
    "-A",
    "-c",
    sql,
  ]);
}

function applySql(database: string, user: string, sql: string): void {
  runDocker(
    [
      "exec",
      "-i",
      container,
      "psql",
      "-v",
      "ON_ERROR_STOP=1",
      "-U",
      user,
      "-d",
      database,
    ],
    sql
  );
}

async function getSchemaFile(path: string): Promise<string> {
  const response = await fetch(`${schemaBaseUrl}/${path}`, {
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) {
    throw new Error(`Could not download pinned router schema file: ${path}`);
  }
  return response.text();
}

async function main() {
  loadEnvConfig(process.cwd(), true);

  const routerUrl = process.env.ROUTER_DATABASE_URL;
  if (!routerUrl) {
    throw new Error("ROUTER_DATABASE_URL is required for local development.");
  }

  const parsedRouterUrl = new URL(routerUrl);
  if (
    !["localhost", "127.0.0.1", "[::1]"].includes(parsedRouterUrl.hostname) ||
    decodeURIComponent(parsedRouterUrl.pathname.slice(1)) !== routerDatabase
  ) {
    throw new Error(
      `Local bootstrap only supports localhost/${routerDatabase}; refusing to modify another database.`
    );
  }

  const user = runDocker([
    "exec",
    container,
    "sh",
    "-c",
    'printf "%s" "$POSTGRES_USER"',
  ]);
  if (!user) throw new Error("Could not determine the local PostgreSQL user.");

  const databaseExists =
    query(
      "postgres",
      `SELECT EXISTS (SELECT 1 FROM pg_database WHERE datname = '${routerDatabase}')`,
      user
    ) === "t";

  if (!databaseExists) {
    console.log(`Creating local database ${routerDatabase}…`);
    runDocker(["exec", container, "createdb", "-U", user, routerDatabase]);
  }

  const tableCount = Number(
    query(
      routerDatabase,
      "SELECT count(*) FROM information_schema.tables WHERE table_schema = 'public'",
      user
    )
  );
  const hasUsersTable =
    query(
      routerDatabase,
      "SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'users')",
      user
    ) === "t";
  const hasAvailabilityTable =
    query(
      routerDatabase,
      "SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'service_availability')",
      user
    ) === "t";

  if (tableCount === 0) {
    console.log(
      "Initializing the local router schema from its pinned revision…"
    );
    for (const path of schemaFiles) {
      applySql(routerDatabase, user, await getSchemaFile(path));
    }
  } else if (!hasAvailabilityTable && hasUsersTable) {
    console.log("Applying the missing local service availability migration…");
    applySql(
      routerDatabase,
      user,
      await getSchemaFile("migrations/004_service_availability.sql")
    );
  } else if (!hasAvailabilityTable) {
    throw new Error(
      `The existing ${routerDatabase} database has a partial schema. Refusing to initialize it automatically.`
    );
  }

  applySql(
    routerDatabase,
    user,
    `CREATE TABLE IF NOT EXISTS user_alert_cooldowns (
      id BIGSERIAL PRIMARY KEY,
      user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      last_low_balance_alert_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      alert_count INT NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );`
  );

  console.log(`Local router database ${routerDatabase} is ready.`);
}

main().catch((error: unknown) => {
  console.error(
    error instanceof Error
      ? error.message
      : "Local router database setup failed."
  );
  process.exitCode = 1;
});
