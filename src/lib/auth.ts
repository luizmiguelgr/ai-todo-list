// STUB DE DESENVOLVIMENTO — não autentica ninguém de verdade.
// Todo request é tratado como o mesmo usuário fixo. Antes de qualquer uso
// fora de ambiente local, substituir por uma integração de auth real
// (sessão, JWT, etc.) que derive o id a partir da requisição.
export function getCurrentUserId(): string {
    return "demo-user";
}
