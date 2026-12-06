# O prompt (para colar em qualquer ferramenta)

Abra a ferramenta de IA que você usa para programar, com a pasta do projeto aberta, e cole o texto abaixo inteiro.
No Claude Code, prefira a skill: `/seguro` (veja o [README](README.md)).

```
Vou publicar este app hoje e não quero ninguém entrando onde não deve. Confere e corrige, um por um:
1. Login seguro de verdade
2. Nenhuma chave de API no navegador
3. Banco fechado: cada usuário só lê o que é dele
4. HTTPS obrigatório
5. Senhas só com hash (argon2 ou bcrypt)
6. Todo formulário validado no servidor
7. Proteção contra XSS
8. Registro de login suspeito, com alerta
9. Área de admin trancada por papel
10. Limite de requisições no login e na API
11. CORS liberado só pro meu domínio
12. Cabeçalhos de segurança (CSP, HSTS, X-Frame-Options)
13. Cookie de sessão com HttpOnly, Secure e SameSite
14. Proteção contra CSRF
15. Link de trocar senha que expira
16. Upload limitado por tipo e tamanho
17. Preço e pagamento conferidos no servidor
18. Aviso de pagamento (webhook) só com assinatura válida
19. Modo debug desligado em produção
20. Variáveis de ambiente conferidas: nada secreto com prefixo público
21. Dependências vulneráveis atualizadas (npm audit)
22. Pacotes sem uso removidos
23. Nenhum arquivo exposto (.env, backup, dump, .git)
24. Histórico do Git varrido atrás de chave vazada
25. Achou chave vazada? Me diz como revogar e trocar na hora
26. Revisão de segurança completa
27. No fim, tenta invadir o app você mesmo, só no ambiente local, e me entrega um relatório: o que achou, o que corrigiu e o que ficou em aberto.

Não apaga nada, não faz commit e não publica nada sem me perguntar. Nunca me mostra uma chave inteira.
```

Prompt nenhum deixa app 100% seguro. Ele confere o básico que quase todo mundo esquece.
