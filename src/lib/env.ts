function requireEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
    }

    return value;
}

export const env = {
    DATABASE_URL: requireEnv("DATABASE_URL"),
};
