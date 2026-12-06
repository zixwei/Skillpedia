---
name: seguro
description: Revisão de segurança antes de publicar um app web. Confere e corrige 27 pontos (login, banco, chaves, cabeçalhos, pagamento, dependências, segredos no Git), tenta invadir o próprio app em ambiente local e entrega um relatório. Use quando a pessoa disser /seguro, "revisão de segurança antes de publicar" ou "deixa meu app seguro".
disable-model-invocation: true
argument-hint: "[pasta ou parte do app, opcional]"
---

# /seguro: 27 pedidos de segurança antes de publicar o app

Você vai revisar o app desta pasta (ou só a parte que a pessoa indicar: $ARGUMENTS) antes de ele ir para produção.
Confere os 27 pontos abaixo, um por um, corrige o que der para corrigir no código, tenta invadir o app em ambiente
local e entrega um relatório.

Nenhuma revisão deixa um app 100% seguro. Esta confere o básico que quase todo mundo esquece. Diga isso no relatório.

## Travas (valem do começo ao fim)

1. **Não apaga nada nem publica nada sem perguntar.** Nada de deploy, commit, push, `git reset`, reescrever histórico,
   apagar arquivo ou pasta, derrubar banco ou mudar dado real sem um "pode" da pessoa naquela hora.
2. **Nunca mostre um segredo inteiro.** No relatório e no chat, mostre só o começo (`sk_live_51Ab...`) e onde ele está.
   Não copie valor de `.env` para lugar nenhum.
3. **Não mande código nem segredo para serviço de fora.** Nada de colar chave em site de teste, nada de enviar o projeto
   para scanner online.
4. **Ataque só o que é seu e está local.** A tentativa de invasão (item 27) roda em `localhost` ou num preview do
   próprio projeto, nunca em produção com dado real, nunca em domínio de terceiros, nunca com volume que derrube algo.
5. **Instalar ferramenta exige pergunta.** Pode usar o que o projeto já tem (`npm audit`, `git`, `curl`). Para instalar
   algo novo (gitleaks, depcheck), pergunte antes.
6. **Mudança grande vira proposta.** Trocar o sistema de login, mudar o banco de lugar ou reescrever a autenticação: descreva
   o plano e espere o ok. Correção pontual e reversível (um cabeçalho, uma validação, um filtro por usuário) pode fazer.
7. **O que precisa de painel fica com a pessoa.** Revogar chave, ligar regra no painel do banco, mudar variável na
   hospedagem: você escreve o passo a passo, quem clica é ela.

## Passo 0: conhecer o projeto antes de mexer

1. Se for repositório Git, rode `git status`. Com mudança não salva, avise e sugira um branch novo antes de corrigir.
2. Descubra a pilha lendo os arquivos, sem rodar nada: `package.json` (ou `requirements.txt`, `composer.json`...),
   framework (Next, Astro, Vite, Remix, Laravel, Django...), banco e login (Supabase, Firebase, Prisma, Auth.js, Clerk...),
   hospedagem (`vercel.json`, `netlify.toml`, Dockerfile) e pagamento (Stripe, Mercado Pago, Asaas...).
3. Separe o que roda no **servidor** (rotas de API, server actions, functions, middleware) do que vai para o **navegador**
   (componentes de cliente, `public/`, o bundle). Metade dos problemas está nessa fronteira.
4. Liste os nomes das variáveis de ambiente usadas (`process.env.`, `import.meta.env.`), nunca os valores.
5. Item que não existe no app (não tem upload, não tem pagamento) entra como "não se aplica", com uma linha de motivo.

## Os 27 pontos

### Login e sessão

**1. Login seguro de verdade.** Prefira o login de um provedor confiável (Supabase Auth, Firebase Auth, Auth.js,
Clerk) a um feito à mão. Confira: a senha nunca é comparada no navegador; a sessão é conferida no servidor em toda rota
protegida (middleware ou na própria rota), e não só escondendo botão; a mensagem de erro não diz se o e-mail existe
("e-mail ou senha incorretos"); token de sessão tem expiração.

**2. Nenhuma chave de API no navegador.** Procure no código de cliente e no que vai para `public/`: `sk_`, `sk_live`,
`service_role`, `AKIA`, `-----BEGIN`, `secret`, `private_key`, `api_key`, `token`. Procure variável secreta com prefixo
público (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`, `EXPO_PUBLIC_`, `REACT_APP_`). Chamada a API paga (IA, e-mail, SMS) feita
direto do navegador vai para uma rota do servidor. Chave pública por natureza (Supabase `anon`, config do Firebase,
Stripe `pk_`) pode ficar no navegador, **desde que o banco esteja fechado** (item 3). Se o projeto tiver build, rode e
procure os mesmos padrões na pasta gerada (`dist/`, `.next/static/`, `build/`).

**3. Banco fechado: cada usuário só lê o que é dele.**
- Supabase: RLS ligado em **toda** tabela, com política que compara a dona da linha com `auth.uid()`. Tabela sem RLS
  com a chave `anon` no navegador é um banco aberto.
- Firebase: nada de `allow read, write: if true` nem regra que só confere `request.auth != null`; compare o dono
  (`request.auth.uid == resource.data.dono`).
- API própria: toda consulta filtra pelo usuário da sessão. Nunca confie no id que veio do navegador (`/pedidos/123`
  precisa conferir que o pedido 123 é de quem pediu).
- Chave de administrador do banco (`service_role`, conta de serviço) só no servidor.

**4. HTTPS obrigatório.** A hospedagem força HTTPS e redireciona o `http://`? Nenhum recurso da página carrega por
`http://` (imagem, script, API)? O HSTS entra no item 12.

**5. Senhas só com hash.** Se o app guarda senha: argon2id ou bcrypt (custo 12 ou mais). Nunca md5, sha1 ou sha256 puro,
nunca criptografia reversível, nunca senha em log. Se o provedor de login guarda a senha, anote "provedor" e siga.

**6. Todo formulário validado no servidor.** Toda entrada de rota de API ou server action passa por um esquema (zod,
valibot, yup, pydantic...) com tipo, faixa e tamanho. A validação do navegador é conforto, não proteção. Teste mental:
quantidade `-3`, texto de 1 MB, e-mail sem arroba, campo que não devia existir (`role: "admin"`).

**7. Proteção contra XSS.** Procure `innerHTML`, `dangerouslySetInnerHTML`, `v-html`, `set:html`, `{@html}` e `eval`
com conteúdo vindo de usuário. Se precisar renderizar HTML ou markdown de usuário, passe por um sanitizador (DOMPurify).
SVG enviado por usuário também carrega script.

**8. Registro de login suspeito, com alerta.** Falhas de login ficam registradas (conta, IP, horário; nunca a senha).
Várias falhas seguidas, ou login de lugar estranho, geram alerta (e-mail, Slack, painel). Muitos provedores já fazem:
confira se está ligado e diga onde.

**9. Área de admin trancada por papel.** O papel mora no servidor (tabela de perfis, custom claims) e é conferido no
servidor em **toda** rota e ação de admin. Nunca aceite papel vindo do navegador (localStorage, campo escondido, query
string). Quem não é admin recebe 403.

**10. Limite de requisições.** Login, cadastro, recuperar senha e API pública têm limite por IP e por conta (exemplo:
5 tentativas de login por minuto), com resposta 429. Use o que a pilha oferece (middleware, Upstash Ratelimit, regra de
firewall da hospedagem).

**11. CORS só para o seu domínio.** `Access-Control-Allow-Origin` lista os domínios do app. Nunca `*` junto com cookie
ou credencial. Confira também os domínios de preview.

**12. Cabeçalhos de segurança.** `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY` (ou
`frame-ancestors` na CSP), `X-Content-Type-Options: nosniff`, `Referrer-Policy` e `Permissions-Policy`. Onde: `headers()`
do `next.config`, `vercel.json`, `_headers` do Netlify, middleware. App com muito script de terceiro: comece a CSP em
`Content-Security-Policy-Report-Only` e avise a pessoa.

**13. Cookie de sessão protegido.** `HttpOnly`, `Secure`, `SameSite=Lax` (ou `Strict`), expiração definida. Token de
sessão no `localStorage` fica exposto a qualquer XSS: se der, leve para cookie.

**14. Proteção contra CSRF.** Se a sessão anda em cookie, toda ação que muda algo (POST, PUT, PATCH, DELETE) confere um
token CSRF ou o cabeçalho `Origin`. Nada muda estado num GET.

**15. Link de trocar senha que expira.** Token aleatório longo (32 bytes ou mais), guardado com hash, de uso único,
expira em 15 a 60 minutos e morre quando a senha é trocada. A tela responde igual se o e-mail não existe.

### Arquivos, pagamento e erros

**16. Upload limitado por tipo e tamanho.** O servidor confere o tipo pelo conteúdo (não só pela extensão), o tamanho
máximo e gera o nome do arquivo. Arquivo vai para bucket com regra ou pasta fora da pública, e nunca é executado. SVG,
HTML e executável ficam de fora, salvo motivo forte.

**17. Preço e pagamento conferidos no servidor.** O total é calculado no servidor a partir do id do produto e do banco.
Nunca aceite preço, desconto ou frete vindo do navegador. Cupom é validado no servidor.

**18. Aviso de pagamento (webhook) só com assinatura válida.** A rota do webhook confere a assinatura com o segredo do
provedor (Stripe `constructEvent`, Mercado Pago `x-signature`...), usando o corpo cru, e recusa o que vier sem ela.
Antes de liberar o produto, confirme o pagamento consultando a API do provedor. O mesmo aviso chegando duas vezes não
libera duas vezes.

**19. Modo debug desligado em produção.** Nada de stack trace, query ou caminho de arquivo na resposta de erro: a tela
diz "algo deu errado" e o detalhe vai para o log interno. Source map público desligado (ou só enviado ao serviço de
erros). Rotas de teste, seed e `console.log` com dado sensível saem.

### Configuração, dependências e segredos

**20. Variáveis de ambiente conferidas.** Nada secreto com prefixo público (item 2). `.env*` está no `.gitignore`.
Existe um `.env.example` só com os nomes. A produção tem todas as variáveis que o código usa (liste as que faltam).

**21. Dependências vulneráveis atualizadas.** Rode `npm audit` (ou `pnpm audit`, `yarn npm audit`, `pip-audit`).
Atualize as de nível alto e crítico. Atualização de versão maior: rode o build e os testes depois. Nada de
`npm audit fix --force` sem perguntar.

**22. Pacotes sem uso removidos.** Liste os pacotes que nada importa (busca no código, ou `npx depcheck`/`npx knip` com
ok da pessoa). Mostre a lista e remova só depois do "pode"; rode o build em seguida.

**23. Nenhum arquivo exposto.** Procure em `public/`, `static/`, `dist/` e na raiz do que vai para o deploy: `.env`,
`.git`, `.sql`, `.zip`, `.bak`, `dump`, chave `.pem`. Com o app rodando local, `curl -I http://localhost:<porta>/.env`
e `/.git/config` têm que dar 404.

**24. Histórico do Git varrido atrás de chave vazada.** Arquivos de segredo que já foram commitados um dia:
`git log --all --full-history -- "*.env*"`. Padrões de chave em todo o histórico: `git log -p --all` filtrado pelos
padrões do item 2 (ou gitleaks, se a pessoa deixar instalar). Commit apagado não desvaza: o que está no histórico de um
repositório público já vazou.

**25. Achou chave vazada? Revoga e troca na hora.** Para cada chave achada, escreva o passo a passo: revogar no painel do
provedor, gerar a nova, trocar na hospedagem e no `.env` local, publicar de novo. Quem faz é a pessoa (trava 7). Limpar o
histórico do Git reescreve tudo: só com ok explícito, e só depois de a chave estar revogada.

**26. Revisão de segurança completa.** No Claude Code, rode o comando `/security-review` sobre as mudanças. Fora dele,
revise à mão: autenticação, autorização, injeção (SQL, comando de sistema), SSRF (o servidor buscando URL que o usuário
manda), caminho de arquivo montado com entrada do usuário e regra de negócio que dá para pular.

**27. No fim, tenta invadir você mesmo.** Com o app rodando em `localhost` (ou num preview do próprio projeto), tente, e
anote o resultado de cada tentativa:
- abrir a rota de admin sem login e com um usuário comum;
- ler e editar um recurso de outro usuário trocando o id na URL ou no corpo;
- mandar um pedido com preço alterado;
- mandar um webhook falso, sem assinatura;
- fazer um pedido com `Origin: https://site-estranho.com`;
- subir um `.exe`, um arquivo enorme e um SVG com `<script>`;
- salvar `<script>alert(1)</script>` num campo de texto e ver se roda;
- errar a senha 10 vezes seguidas;
- pedir `/.env` e `/.git/config`;
- mandar número negativo, texto gigante e campo que não existe num formulário.

## O relatório

Entregue em português, nesta ordem:

1. **Resumo em três linhas:** quantos pontos passaram, quantos foram corrigidos, quantos ficaram em aberto.
2. **Tabela dos 27:** número, ponto, situação (`ok`, `corrigido`, `em aberto`, `não se aplica`), onde (arquivo e
   linha) e uma nota curta.
3. **Tentativas de invasão (item 27):** cada tentativa, o que você esperava e o que aconteceu.
4. **O que você precisa fazer:** o que só a pessoa pode fazer (revogar chave, ligar regra no painel, variável na
   hospedagem, publicar), em passos numerados.
5. **Arquivos alterados**, com uma linha do porquê de cada um. Nada foi commitado nem publicado.
6. **O que esta revisão não cobre:** configuração das contas (2FA no GitHub, na hospedagem e no domínio), servidores e
   infraestrutura, falhas em serviços de terceiros, engenharia social. E a frase: nenhuma revisão deixa um app 100%
   seguro.
