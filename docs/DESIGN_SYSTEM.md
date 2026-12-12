# VelosAds — Design System

> **Produto:** VelosAds  
> **Versão:** 1.0 — MVP  
> **Status:** Base visual inicial  
> **Referência:** protótipo criado no Figma com dashboard administrativo, gestão de campanhas e player quiosque responsivo.

---

## 1. Objetivo

Definir os padrões visuais e de interação utilizados na VelosAds, garantindo consistência entre o painel administrativo e o player de mídia. O sistema deve transmitir confiança e clareza no painel e reduzir distrações no player.

A interface será construída com React, JavaScript e SCSS. Os valores abaixo devem ser centralizados em tokens CSS/SCSS, evitando cores, espaçamentos e estilos duplicados em cada componente.

## 2. Princípios de design

1. **Clareza:** cada página deve ter título, contexto e ação principal bem identificados.
2. **Hierarquia:** métricas e estados importantes devem ser encontrados rapidamente.
3. **Consistência:** os mesmos padrões devem funcionar em todas as telas administrativas.
4. **Acessibilidade:** contraste, foco visível, semântica e navegação por teclado são requisitos.
5. **Responsividade:** a interface deve adaptar a organização do conteúdo, não apenas reduzir os elementos.
6. **Foco no player:** o passageiro deve visualizar o anúncio sem menus, botões de administração ou controles desnecessários.
7. **Separação de contextos:** o painel administrativo e o player têm layouts, navegação e requisitos de interação diferentes.

## 3. Identidade e paleta de cores

A paleta usa azul escuro como base de confiança, azul vivo para ações primárias e verde/teal para estados positivos e elementos de reprodução.

| Token | Hex | Uso |
|---|---|---|
| `color-brand-navy` | `#0E1A2E` | Sidebar, cabeçalho escuro e player |
| `color-brand-blue` | `#2963E8` | Botões primários, links e foco |
| `color-brand-teal` | `#0F9E91` | Progresso do player e destaque secundário |
| `color-status-success` | `#1F9963` | Estado ativo/online/concluído |
| `color-status-warning` | `#ED9C29` | Agendada, atenção ou alerta |
| `color-brand-purple` | `#6B52C7` | Métricas secundárias e gráficos |
| `color-background` | `#F5F7FB` | Fundo padrão do painel |
| `color-surface` | `#FFFFFF` | Cards, formulários e tabelas |
| `color-text-primary` | `#121A29` | Texto principal |
| `color-text-muted` | `#66768C` | Texto secundário e descrições |
| `color-border` | `#E0E5ED` | Bordas e divisores |
| `color-soft-blue` | `#E8EEFF` | Fundo de status informativo |
| `color-soft-green` | `#E3F6EB` | Fundo de status positivo |
| `color-soft-amber` | `#FFF5E0` | Fundo de status de atenção |
| `color-player-background` | `#070B12` | Fundo externo do player |
| `color-player-surface` | `#1F2E45` | Área de mídia em prévia |

Os valores devem ser aprovados visualmente no Figma e conferidos com os tokens definitivos do SCSS antes de produção.

### Regras de cor

- Não usar cor como único meio de identificar status: incluir texto ou ícone acompanhado de rótulo.
- Azul é a ação primária; não usar o mesmo tratamento para ações destrutivas.
- Vermelho fica reservado para erro, exclusão ou ação destrutiva.
- Estados de hover/focus/disabled devem manter contraste adequado.
- No player, o conteúdo do anunciante deve ter prioridade visual sobre a marca da plataforma.

## 4. Tipografia

**Família principal:** Inter.

| Token | Tamanho | Peso | Uso |
|---|---:|---|---|
| `font-display` | 32 px | 700 | Títulos de páginas especiais/marketing |
| `font-h1` | 26 px | 700 | Título de página desktop |
| `font-h2` | 20 px | 600 | Título de seção |
| `font-h3` | 16 px | 600 | Título de card e painel |
| `font-body` | 14 px | 400 | Texto padrão |
| `font-body-sm` | 12 px | 400 | Tabela e conteúdo auxiliar |
| `font-label` | 11 px | 600 | Labels e cabeçalhos de tabela |
| `font-caption` | 10 px | 400 | Metadados e suporte |
| `font-player-title` | 36–56 px | 700 | Título principal no anúncio, conforme formato |

### Regras tipográficas

- Usar títulos em sentence case, evitando blocos inteiros em caixa alta.
- Usar pesos 400, 600 e 700; evitar criar muitos pesos sem necessidade.
- Manter altura de linha confortável: aproximadamente 1.4 para texto corrido.
- Métricas devem usar números legíveis e alinhamento consistente.
- Não reduzir texto essencial para caber em um card; reorganizar o layout.

## 5. Espaçamento e grid

Escala baseada em múltiplos de 4 px:

| Token | Valor |
|---|---:|
| `space-1` | 4 px |
| `space-2` | 8 px |
| `space-3` | 12 px |
| `space-4` | 16 px |
| `space-6` | 24 px |
| `space-8` | 32 px |
| `space-10` | 40 px |
| `space-12` | 48 px |
| `space-16` | 64 px |

### Containers e grid

- **Desktop (≥ 1200 px):** grid de 12 colunas, largura fluida com máximo recomendado de 1440 px e padding horizontal de 32 px.
- **Tablet (768–1199 px):** grid de 8 colunas, padding horizontal de 24 px.
- **Mobile (< 768 px):** grid de 4 colunas, padding horizontal de 16–20 px.
- Gap padrão entre colunas: 16–24 px conforme densidade.
- Conteúdo principal deve manter largura de leitura e evitar tabelas largas sem estratégia de rolagem ou transformação.

## 6. Breakpoints responsivos

| Nome | Largura CSS | Tratamento |
|---|---:|---|
| `mobile` | até 767 px | navegação compacta, cards em uma ou duas colunas, formulários em coluna |
| `tablet` | 768–1199 px | sidebar recolhida ou navegação superior, cards em grade adaptável |
| `desktop` | 1200–1439 px | sidebar expandida e grade administrativa completa |
| `wide` | 1440 px ou mais | conteúdo com largura máxima e respiro lateral |

Os breakpoints devem ser utilizados conforme a necessidade do conteúdo. Não criar regras rígidas que causem overflow entre larguras próximas.

## 7. Bordas, raios e sombras

| Token | Valor | Uso |
|---|---|---|
| `radius-sm` | 6 px | campos pequenos, chips compactos |
| `radius-md` | 10 px | botões e inputs |
| `radius-lg` | 14 px | cards e tabelas |
| `radius-xl` | 20 px | painéis de destaque e frames de player |
| `radius-pill` | 999 px | badges e chips |
| `border-width` | 1 px | bordas padrão |

Sombras devem ser suaves e usadas apenas para separar superfícies elevadas. A interface administrativa deve priorizar bordas e contraste de superfície, sem depender de sombras fortes.

## 8. Componentes

### 8.1 Botões

Variantes:

- **Primary:** ação principal da página, fundo azul e texto branco.
- **Secondary:** ação complementar, fundo branco e borda neutra.
- **Tertiary/Ghost:** ação de baixa ênfase, sem fundo persistente.
- **Danger:** ações destrutivas, cor de erro e confirmação quando necessário.

Tamanhos:

- Small: altura aproximada de 32 px.
- Medium: altura aproximada de 40 px.
- Large: altura aproximada de 48 px.

Regras:

- O botão deve ter texto que descreva a ação.
- A área de interação deve ter pelo menos 44 × 44 px quando viável.
- Desabilitado deve ter aparência clara e não parecer ativo.
- Estados obrigatórios: default, hover, focus-visible, active, disabled e loading.

### 8.2 Inputs e formulários

- Todo campo deve ter `<label>` visível e associado por `htmlFor`/`id`.
- Placeholder não substitui label.
- Erros aparecem próximos ao campo e devem ser associados com `aria-describedby`.
- Utilizar tipos de input apropriados (`email`, `tel`, `date`, `datetime-local`, `number`).
- Campos obrigatórios devem ser identificados antes do envio.
- Em mobile, os campos devem ocupar a largura disponível.

### 8.3 Cards de métricas

Estrutura recomendada:

1. Indicador/ícone com fundo suave.
2. Rótulo curto.
3. Valor principal em destaque.
4. Complemento ou comparação contextual.

Os cards devem manter alturas consistentes quando estiverem na mesma grade. Em telas menores, reduzir colunas, não a legibilidade do número.

### 8.4 Badges de status

| Status | Fundo | Texto |
|---|---|---|
| Ativa / Online / Concluída | `color-soft-green` | `color-status-success` |
| Agendada / Informativa | `color-soft-blue` | `color-brand-blue` |
| Atenção / Pendente | `color-soft-amber` | tom âmbar escuro |
| Pausada | neutro ou soft amber | texto neutro/âmbar |
| Erro / Offline crítico | fundo vermelho suave | vermelho escuro |

O texto do badge deve ser explícito: “Online”, “Offline”, “Ativa”, “Pausada”, etc.

### 8.5 Tabelas

- Cabeçalho com rótulos claros e contraste suficiente.
- Alinhamento consistente por coluna.
- Linhas divisórias sutis.
- Ações por linha agrupadas em menu ou coluna própria.
- No mobile, converter linhas em cards ou oferecer rolagem horizontal controlada, dependendo do conteúdo.
- Não depender de hover para revelar uma ação essencial.

### 8.6 Navegação administrativa

Desktop:

- Sidebar escura fixa ou persistente.
- Marca no topo.
- Links com ícone e rótulo.
- Item ativo com fundo distinto e texto de alto contraste.
- Conta do usuário na área inferior.

Tablet:

- Sidebar reduzida, drawer ou navegação superior conforme largura disponível.
- Não comprimir a área de conteúdo até tornar tabelas ilegíveis.

Mobile:

- Navegação inferior ou menu compacto.
- Exibir apenas as áreas prioritárias; demais opções ficam em menu.
- Manter indicação clara da página atual.

### 8.7 Modais e confirmações

- Usar modal para confirmação destrutiva ou tarefa curta.
- Tarefas extensas, como formulários complexos, devem preferencialmente ter página própria.
- Fechamento por botão explícito e, quando adequado, tecla Escape.
- Gerenciar foco e devolver foco ao elemento que abriu o modal.

### 8.8 Player de anúncios

O player é uma interface distinta do painel:

- Ocupa toda a área útil do display, preferencialmente em orientação landscape no primeiro tablet-alvo.
- Não apresenta sidebar, navegação administrativa, botões de configuração ou controles de vídeo ao passageiro.
- Reproduz conteúdo automaticamente e em sequência.
- Prioriza o vídeo/imagem do anunciante; a identificação VelosAds pode ser discreta.
- Pode apresentar QR code, telefone ou chamada para ação informativa dentro do próprio criativo.
- A chamada para ação não deve parecer um botão interativo, pois o passageiro não deve precisar tocar na tela.
- Progresso entre anúncios pode ser mostrado de forma discreta.
- O player deve ter estados de carregamento, sem conexão, sem campanha disponível e falha de mídia.
- Por padrão, iniciar vídeos sem áudio.
- O layout deve evitar flashes, animações agressivas ou elementos que possam distrair o motorista.

## 9. Layouts de referência

### 9.1 Dashboard desktop

- Sidebar com aproximadamente 240–250 px.
- Cabeçalho da área principal com título, subtítulo e ação primária.
- Linha inicial com quatro cards de métricas.
- Seção intermediária com gráfico e campanhas recentes.
- Tabela/lista de dispositivos na parte inferior.

### 9.2 Campanhas desktop

- Título e botão “Criar campanha”.
- Barra de busca e filtros.
- Tabela com campanha, período, dispositivos e status.
- Ações acessíveis para editar, pausar, ativar e arquivar.

### 9.3 Dashboard mobile

- Cabeçalho compacto com marca.
- Saudação e resumo.
- Cards de métricas em duas colunas quando houver espaço suficiente; uma coluna em larguras menores.
- Campanhas recentes em lista vertical.
- Navegação inferior ou menu compacto.

### 9.4 Player tablet

- Fundo externo escuro.
- Área de mídia dominante.
- Composição de anúncio adaptada ao formato do criativo.
- QR code e contato podem ocupar uma área auxiliar.
- Sem ações administrativas visíveis.

## 10. Acessibilidade

- HTML semântico e landmarks adequados.
- Hierarquia de títulos sem pular níveis sem motivo.
- Contraste mínimo conforme WCAG 2.2 AA como objetivo de implementação.
- Foco de teclado sempre visível.
- Estados não comunicados somente por cor.
- Imagens informativas com `alt` descritivo; imagens decorativas com `alt=""`.
- Controles interativos com nome acessível.
- Respeitar `prefers-reduced-motion`.
- Formulários com mensagens de erro e sucesso que possam ser anunciadas por leitores de tela.

## 11. Motion e feedback

- Transições administrativas curtas e discretas (aproximadamente 120–200 ms).
- Feedback imediato em ações de salvar, excluir, ativar ou pausar.
- Skeletons podem ser usados em listas e cards durante carregamento.
- Evitar animação contínua no dashboard.
- No player, priorizar cortes/transições suaves e discretas entre conteúdos, sem movimento repetitivo da interface.
- Desabilitar ou reduzir animações quando `prefers-reduced-motion: reduce` estiver ativo.

## 12. Tokens SCSS sugeridos

```scss
:root {
  --color-brand-navy: #0e1a2e;
  --color-brand-blue: #2963e8;
  --color-brand-teal: #0f9e91;
  --color-status-success: #1f9963;
  --color-status-warning: #ed9c29;
  --color-brand-purple: #6b52c7;

  --color-background: #f5f7fb;
  --color-surface: #ffffff;
  --color-text-primary: #121a29;
  --color-text-muted: #66768c;
  --color-border: #e0e5ed;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 20px;
  --radius-pill: 999px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;

  --font-family-base: "Inter", system-ui, sans-serif;
}
```

## 13. Estrutura SCSS sugerida

```text
src/styles/
├── abstracts/
│   ├── _tokens.scss
│   ├── _mixins.scss
│   └── _functions.scss
├── base/
│   ├── _reset.scss
│   ├── _typography.scss
│   └── _global.scss
├── layout/
│   ├── _admin-shell.scss
│   ├── _sidebar.scss
│   └── _responsive.scss
├── components/
│   ├── _button.scss
│   ├── _input.scss
│   ├── _card.scss
│   ├── _badge.scss
│   ├── _table.scss
│   └── _modal.scss
└── pages/
    ├── _dashboard.scss
    ├── _campaigns.scss
    └── _player.scss
```

O projeto deve preferir estilos por componente ou módulo. Evitar seletores globais muito específicos e `!important` como solução padrão.

## 14. Padrões de código frontend

- Componentes React em PascalCase (`CampaignCard.jsx`).
- Hooks customizados começam com `use` (`useCampaigns.js`).
- Variáveis e funções em camelCase.
- Constantes globais em UPPER_SNAKE_CASE quando forem realmente constantes.
- Componentes devem ter responsabilidade única e props explícitas.
- Usar elementos HTML corretos: `<button>` para ações, `<a>` para navegação, `<form>` para formulários.
- Não usar `div` como botão.
- Evitar lógica de negócio complexa dentro do JSX; extrair para hooks, serviços ou módulos de domínio.
- Centralizar chamadas HTTP em uma camada de serviços.
- Tratar estados de loading, erro, vazio e sucesso.
- Não guardar segredos, tokens administrativos ou dados sensíveis em código-fonte.

## 15. Do / Don't

### Fazer

- Usar títulos claros e ações previsíveis.
- Manter espaçamentos consistentes.
- Mostrar status por texto e cor.
- Usar contraste e foco visível.
- Testar cada tela nos breakpoints definidos.
- Manter painel e player como contextos visuais separados.

### Evitar

- Misturar a navegação do painel no player.
- Usar badges coloridos em excesso.
- Utilizar somente ícones sem rótulo em ações críticas.
- Reduzir a fonte de tabelas para resolver falta de espaço.
- Incluir animações chamativas no tablet dentro do veículo.
- Apresentar métricas de reprodução como prova de audiência humana.

## 16. Checklist de revisão visual

- [ ] O título e a ação principal estão claros?
- [ ] O layout funciona em 390 px, 768 px, 1024 px e 1440 px?
- [ ] Não existe rolagem horizontal inesperada?
- [ ] Todos os inputs têm labels?
- [ ] O foco de teclado é visível?
- [ ] Os status têm rótulos textuais?
- [ ] Os estados vazio, loading e erro foram previstos?
- [ ] Os botões possuem estados hover/focus/disabled/loading?
- [ ] O player não mostra controles ou rotas administrativas?
- [ ] O conteúdo do anúncio permanece legível em landscape no Galaxy Tab A9+?
- [ ] O player permanece discreto e não exige interação do motorista ou passageiro?

---

**Documento vivo:** qualquer novo componente ou token visual deve ser adicionado aqui antes de criar variações isoladas em telas individuais.
