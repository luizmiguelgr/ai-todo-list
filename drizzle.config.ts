import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";
// defineConfig só existe para dar autocomplete/checagem de tipos

// carrega manualmente o .env.local, porque drizzle-kit não tem carregamento automático
config({ path: ".env.local" });

export default defineConfig({
    // conhecer estrutura do banco
    schema: "./src/db/schema.ts",

    // pasta onde drizzle-kit vai salvar os arquivos SQL
    out: "./drizzle",

    // informa que estamos usando Postgres
    dialect: "postgresql",

    dbCredentials: {
        // pega a connection string do .env.local
        // o ! é para enfatizar que existe
        url: process.env.DIRECT_URL!,
    },

});