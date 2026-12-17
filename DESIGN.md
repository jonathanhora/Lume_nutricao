# DESIGN.md · Lume Nutrição Feminina · v10

Landing page de uma **marca fictícia**, feita como modelo de portfólio. A marca, a profissional, o método, os números, os depoimentos, o telefone, o registro profissional e as redes sociais são inventados. O layout e o sistema visual vêm da v9.

## Marca
- **Nome:** Lume Nutrição Feminina.
- **Profissional:** Helena Duarte, nutricionista clínica (personagem fictícia; o registro "CRN-3 00000" é um marcador).
- **Produto:** Consulta Diagnóstica RAIZ, presencial em Moema (SP), R$ 180, cerca de 90 minutos.
- **Método RAIZ:** Relação com a comida · Absorção · Interação hormonal · Zelo diário.
- **Contato:** WhatsApp (11) 90000-0000 e Instagram @lume.nutricao são marcadores. Troque pelos dados reais antes de publicar.

## Logo
Símbolo: uma janela em arco com um raminho de três folhas e um ponto de luz dourado (#B98A52) no alto. Ele junta a "luz" do nome com a ideia de raiz do método. Nome em Cormorant Garamond 500 e a linha "nutrição feminina" em Hanken Grotesk 13px com espaçamento leve.
- Arquivo: `img/logo-simbolo.svg` (também usado como favicon). No HTML, o símbolo é o `<symbol id="logo-mark">` e herda a cor do texto.
- Figma: arquivo "prospecção", página **Lume Nutrição Feminina**, componentes `Logo/Símbolo`, `Logo/Horizontal · claro` e `Logo/Horizontal · escuro`.

## Imagens (geradas no Figma, página Lume Nutrição Feminina)
- `abertura.jpg`: paciente lendo o relatório com a nutricionista.
- `helena.jpg`: retrato da nutricionista fictícia (720×900).
- `indicacao.jpg`: mulher tomando chá no banco da janela.
- `planner.jpg`: caderno, chá de hibisco e figos (investimento).
- `fechamento.jpg`: mingau com framboesas e pera.
- `etapa-01` a `etapa-04.jpg`: as quatro etapas da consulta (sem marca, reaproveitadas da v9).

## Cor
| Token | Valor | Papel |
|---|---|---|
| `--page` | #FAF5F1 | fundo |
| `--paper` | #FFFDFA | ficha e cards |
| `--tint` | #F3E7E1 | faixas alternadas |
| `--ink` / `--ink-2` / `--ink-3` | #2B1519 / #614C51 / #6F5B60 | texto principal, secundário e meta |
| `--wine` | #5A1F2C | acento: botões, marcas, foco |
| `--deep` | #2A1418 | Método e fechamento |
| `--letter` | #E7C8BD | letras R A I Z sobre o escuro |
| dourado do logo | #B98A52 | só no ponto de luz do símbolo |

## Tipo
Cormorant Garamond (títulos, letras do método), Hanken Grotesk (interface e texto) e Pinyon Script só na citação da nutricionista. Escala: 13 · 15 · 17 · 19 · 24 · 32 · 44 · 72 · 128 px.

## Movimento e interação
Igual à v9: revelação suave ao rolar, entrada da ficha na abertura, troca de imagem nas etapas, letras do método douradas no hover, contagem dos números, carrossel de depoimentos a cada 3s e acordeão nativo. Com `prefers-reduced-motion`, tudo fica parado.

Animações leves acrescentadas na v10:
- **Logo:** o raminho se desenha ao carregar (1,6s) e o ponto de luz dourado acende em seguida.
- **Títulos:** o H1 e os títulos de seção sobem palavra por palavra, com 50ms entre elas.
- **Abertura:** a foto se aproxima devagar (de 1,08 para 1) e a ficha "Seu mapa RAIZ" flutua 6px num ciclo de 7s.
- **Paralaxe leve** nas fotos da abertura, da indicação e do fechamento (5 a 7% do deslocamento).
- **Fios das listas** (sinais, etapas e indicação) se desenham da esquerda para a direita, em sequência.
- **Indicação:** cada item entra pela direita com fade (48px, 0,9s), um de cada vez, com 0,45s entre eles; o fio e o raminho de cada item aparecem logo depois dele, e a linha do WhatsApp entra por último.
- **Raminhos da indicação** crescem ao aparecer; **ícones dos sinais** sobem em sequência.
- **Botões:** um brilho suave atravessa o botão no hover.
