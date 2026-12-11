---
name: funnel-sales
description: "Pensa o funil de vendas inteiro de um infoproduto com uma equipe de 22 copywriters + Copy Chief (agentes do copy-squad: Russell Brunson, Jon Benson, Eugene Schwartz, Todd Brown, Dan Kennedy, Gary Halbert, Gary Bencivenga, Claude Hopkins, André Chaperon e outros) que pensa, escreve e revisa: jornada da compradora, promessa, mecanismo, produto de cada etapa (entradas, order bump, até 3 upsells com downsell, recorrência) com o porquê de cada um, conta de valor médio e CPA de equilíbrio, página por página, VSL quando couber, copys de todas as etapas com os copywriters em paralelo e auditoria Hopkins e um mapa ilustrado e arrastável estilo Funnelytics (setas verde = comprou, vermelha = não comprou) + PNG. Ative em \"funnel sales\", \"monta o funil\", \"desenha o funil\", \"funil de vendas\", \"mapa do funil\", \"funil com upsell e downsell\", \"estilo funnelytics\", \"funil do Russell Brunson\", \"VSL do Jon Benson\", \"/funnel-sales\"."
---

# Funnel Sales

Do produto ao mapa pronto para mostrar. O valor da skill está no raciocínio das etapas 2 a 4 (fórmula secreta → jornada → produtos), pensado pela equipe de copywriters em `squad-copy/` (você faz o papel de Copy Chief); o mapa só ilustra o que foi pensado.

**Leia `referencias/squad-no-funil.md` antes de começar:** ele diz qual copywriter entra em cada etapa, em 3 rodadas (pensar → escrever → revisar), com o prompt pronto. A saída fica numa pasta do projeto:

```
<projeto>/FUNIL.md                 estratégia completa
<projeto>/copys/00-BRIEFING.md     base comum dos copywriters
<projeto>/mesa/1..4-*.md           o que cada copywriter recomendou (rodada 1)
<projeto>/copys/01..05-*.md        copys de todas as etapas (04 = VSL, se houver)
<projeto>/funil-mapa/funil.json    dados do mapa
<projeto>/funil-mapa/index.html    mapa arrastável
<projeto>/funil-mapa/funil.png     imagem em alta resolução
```

Português do Brasil em tudo. Siga as etapas na ordem; não pule para o desenho antes da conta fechar.

## 1. Entradas (pergunte só o que faltar)

| Entrada | Por que muda o funil |
|---|---|
| Produto e o que entrega | define promessa, bump e upsells complementares |
| Preço de entrada | até ~R$ 50 = oferta direta; R$ 50 a 500 = página + checkout + upsell; acima = captura + call |
| Tráfego | Meta frio pede página completa; lista/orgânico, página curta |
| Nível de consciência | quem não sabe que tem o problema precisa de etapa de educação antes |
| Checkout | qual plataforma (Naut, Hotmart, Kiwify, Eduzz, próprio...): define taxas, se tem order bump e se o upsell é de 1 clique |
| O que já existe | página, lista, domínio, pixel: reaproveitar |

Se preço e tráfego brigam (ticket alto com checkout direto em tráfego frio), diga antes de desenhar.

## 2. Fórmula secreta e formato (lente Russell Brunson)

Lance a **rodada 1 (pensar)** de `squad-no-funil.md`: Schwartz (diagnóstico), Brunson (estrutura), Todd Brown + Benson (ideia e mecanismo), Kennedy + Sugarman (ofertas), em paralelo. Enquanto trabalham, leia `referencias/mesa-de-copywriters.md` (resumo rápido das lentes). Com as respostas, feche a **fórmula secreta**: quem é o cliente dos sonhos, onde ele já está, qual isca o atrai e qual resultado você entrega em cada degrau. Depois escolha o **tipo de funil** pela tabela 6.10 da lente Brunson, conferindo com a tabela abaixo.

Os 10 funis clássicos (estilo ClickFunnels: isca digital, oferta de entrada, livro grátis + frete, VSL, webinário, lançamento, desafio, aplicação, quiz, assinatura) estão em `referencias/funis-clickfunnels.md`, cada um com mapa pronto em `modelos-funil/`. Comece pelo modelo do formato escolhido. Escolha um e adapte; não invente formato novo para oferta comum. Low ticket com tráfego frio = **oferta direta + order bump + upsells pós-compra**. Detalhes em `referencias/raciocinio.md` (tabela de formatos).

## 3. Jornada da compradora, virada e mecanismo

**Leia `referencias/pensar-produtos.md` inteiro antes desta etapa. Ele é o coração da skill.** Use as respostas da rodada 1 (`mesa/1-diagnostico.md` e `mesa/3-ideia-e-mecanismo.md`).

1. Escreva a **jornada em 6 momentos**: dor de hoje, o que já tentou, primeiro resultado, resultado completo, o que trava logo depois e o próximo sonho. Cada momento vira uma etapa ou um produto.
2. **Virada:** as 3 causas reais de ter falhado antes + uma frase que tira a culpa dela ("o problema nunca foi a sua mão").
3. **Mecanismo:** um nome próprio + 3 passos, um para cada causa.
4. **Consciência e sofisticação (Schwartz):** em que nível chega o tráfego e quantas promessas iguais esse público já viu. Isso define o título e se o mecanismo precisa ser mais forte.
5. **As 3 falsas crenças (Brunson):** sobre o caminho, sobre si mesma e sobre fatores externos. Para cada uma, a história verdadeira que a quebra. Ache a grande peça de dominó.
6. **Mecanismo do problema + mecanismo da solução (Todd Brown)**, encaixados um no outro.
7. **Promessa:** resultado técnico e específico. Escreva também a lista do que NÃO prometer (renda, faturamento, cura, prazo).

## 4. Os produtos de cada etapa e a escada de preços

Partindo de `mesa/2-estrutura.md` (Brunson) e `mesa/4-ofertas.md` (Kennedy e Sugarman), crie um produto de cada vez, na ordem da jornada, passando cada um pelas **5 perguntas** de `pensar-produtos.md`: ela quer isso agora? complementa ou compete? dá para explicar em uma frase? o preço cabe no impulso? dá para entregar de verdade?

- **Entrada A** = primeiro resultado (impulso). **Entrada B** = resultado completo + bônus que ajudam a usar (âncora, cerca de 2x A).
- **Order bump** = ferramenta para aplicar o que comprou; serve para A e B; nunca o tema do upsell.
- **Upsell 1** = o próximo passo natural ("aprendeu a fazer, agora aprenda a ___"). Muda o tipo de resultado, não o tamanho.
- **Downsell de cada upsell** = a parte mais desejada do upsell sozinha, nunca o mesmo produto mais barato.
- **Upsells 2 e 3** = continuam a história (fazer → atender → divulgar → ampliar).
- **Back end** = recorrência ou lista de espera.
- **Recuperação:** para cada lugar onde a pessoa sai sem comprar, decida o que a traz de volta (retargeting, Pix, e-mail D+10).

Passe a oferta de entrada B pela **equação de valor (Hormozi)**: liste os obstáculos que ela vai encontrar e transforme cada um num bônus ou recurso; dê à oferta um nome que diga o resultado; deixe a garantia clara. Monte a **pilha (Brunson)** que vai aparecer no fechamento da página e de cada upsell.

Faça o **teste da história**: leia a escada como uma frase ("ela começa com ___, logo leva ___, então ___..."). O degrau que não continua a frase sai ou muda de lugar.

Registre também a tabela **Copywriter · Recomendou · Decisão · Por quê**. Na tabela da escada, preencha em toda linha: degrau · produto · preço · promessa · o que entrega · **por que combina**. Regras de upsell (de `post-purchase-upsell-flow`): uma oferta por tela; "Não, obrigada" honesto; downsell só para quem recusou; aceitando ou não o downsell, a pessoa segue para o próximo upsell. Avise que 3 upsells em ticket baixo cansam: ligar o 1 primeiro. Marque como **[confirmar]** tudo o que você sugeriu.

## 5. A conta

Tabela de suposições (escolha entre os planos, aceite do bump, de cada upsell e downsell) → **valor médio por comprador** e **CPA de equilíbrio** (valor médio menos taxas). Sempre rotulado como estimativa, nunca promessa. Fórmula e taxas de referência em `referencias/raciocinio.md`.

## 6. Página por página (e VSL quando couber)

Decida com a resposta do **Jon Benson** na rodada 1 se a página de vendas vira VSL (vídeo de texto narrado) ou página escrita: público frio, produto de R$ 47 para cima ou mecanismo que precisa ser explicado pedem VSL; impulso barato com público que já quer a solução pode ser só página. Se for VSL, ele é escrito na rodada 2 (`jon-benson` + `stefan-georgi`, tarefa `write-vsl-script.md`) em `copys/04-vsl.md`. Cada peça precisa ter **gancho, história e oferta**.

Para cada etapa: objetivo (uma ação), quem chega, topo (título/subtítulo/botão), seções em ordem, objeções e onde respondem, prova honesta, campos, saída se não converter, meta. Metas de referência: página → checkout 5 a 15%; checkout → compra 30 a 60%; bump 20 a 30%; upsell 10 a 30%; downsell 10 a 20%. **Tripwire:** front R$ 19,90 e upsell 1 de no mínimo R$ 39,99 com meta de 40% de conversão; as etapas seguintes vão caindo (depende do CPA, ver `referencias/raciocinio.md`).

Depois: **traqueamento que bloqueia o lançamento** (evento por etapa, clid repassado, compra pelo servidor com valor, um teste A/B definido) e **ordem de construção** (checkout antes da página). Escreva tudo em `FUNIL.md`, terminando com "Para você confirmar".

## 7. Copys: rodadas 2 (escrever) e 3 (revisar) da equipe

1. Escreva `copys/00-BRIEFING.md` com o modelo de `referencias/copywriters.md`, com tudo o que a rodada 1 decidiu (fórmula secreta, 3 falsas crenças, mecanismos, produtos, pilha).
2. **Rodada 2:** lance em paralelo os copywriters da tabela de `squad-no-funil.md`: anúncios (Brunson + Frank Kern), página (Halbert + Bencivenga), VSL se houver (Benson + Georgi), checkout/upsells/obrigado (Brunson + Kennedy), recuperação e e-mails (Chaperon + Settle + EPIC do Benson).
3. Enquanto escrevem, faça o mapa (etapa 8).
4. **Rodada 3:** Hopkins (auditoria, mínimo 85/100), Sugarman (30 gatilhos, mínimo 80%) e Copy Chief (consistência entre as peças). Aplique as correções; quem ficou abaixo da nota refaz uma vez.
5. Confira você mesmo: sem travessão "—", sem promessa de renda, sem depoimento inventado, sem escassez falsa, "não" honesto. Liste os espaços em aberto.

Se o usuário pedir algo mais leve, use a versão enxuta do fim de `squad-no-funil.md`. Se a pasta `squad-copy/` não existir, use os prompts de `referencias/copywriters.md` com as lentes de `mesa-de-copywriters.md`.

## 8. O mapa ilustrado

1. Escreva `funil-mapa/funil.json` seguindo `referencias/formato-funil-json.md` (exemplo completo em `modelos-funil/exemplo-unha-de-atelie.json`). Use as fotos da página do projeto em `img` quando houver (caminho relativo à pasta `funil-mapa/`).
2. Rode:
   ```bash
   python3 <pasta-desta-skill>/scripts/montar_mapa.py <projeto>/funil-mapa/funil.json <projeto>/funil-mapa --abrir
   ```
   (no Windows, `python` no lugar de `python3`. Sem Chrome/Edge o mapa funciona, só não sai o PNG.)
3. Olhe o `funil.png` (Read). Corrija sobreposição de texto, setas cruzando etiquetas, etapas fora da tela; ajuste `x`/`y`/`largura`/`altura` e rode de novo.

Cores das setas (não use faixas de fundo para separar): **verde `v`** = comprou (pagou, "sim" de upsell/downsell, com o valor no rótulo); **vermelha `n`** = não comprou ("não, obrigada", sem rótulo); **vermelha pontilhada `nd`** = abandono que vai para recuperação (com rótulo); **rosa pontilhada `d`** = volta da recuperação; **cinza** = caminho sem decisão de compra. Do downsell saem duas setas para o próximo passo: verde com desvio -12 e vermelha com desvio 12.

Movimento: as etapas entram em sequência na ordem do funil, as setas se desenham, bolinhas andam pelas setas (verdes onde comprou, vermelhas onde não comprou), as fontes de tráfego pulsam, os losangos pulsam e os botões das páginas brilham. O botão "Pausar animação" para tudo; quem tem movimento reduzido no sistema vê o mapa parado; o PNG sai parado e completo.

No mapa: arrastar uma etapa a move (posição salva no navegador); arrastar o fundo anda pelo mapa; "Voltar ao original" desfaz.

## 9. Entrega

Responda com: tabela etapa · produto · preço · promessa; os 3 textos mais fortes das copys; onde estão os arquivos; o valor médio e o CPA de equilíbrio (estimativa); a lista "para você confirmar". Se o usuário quiser em outra ferramenta: Funnelytics grátis não cria workspace; Miro grátis fica feio com Mermaid, então mande arrastar o `funil.png` para o quadro.

## Limites

- Não prometer renda, cura ou resultado garantido; não inventar depoimento, nome ou número de alunos; não criar escassez falsa.
- Não publicar página, subir campanha nem criar produto na plataforma de pagamento sem OK.
- Não gastar crédito pago (geração de imagem/vídeo) sem perguntar.
