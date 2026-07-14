import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first");

import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL!, { prepare: false });

async function main() {
  console.log("Tentando conectar...");
  try {
    const resultado = await sql`SELECT 1 as ok`;
    console.log("Conexão funcionou:", resultado);
  } catch (erro) {
    console.error("Erro de conexão:", erro);
  } finally {
    await sql.end();
    process.exit(0);
  }
}

main();