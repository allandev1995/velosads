# VelosAds — Especificação do Produto (SPEC)

> **Produto:** VelosAds  
> **Significado do nome:** “Velos”, de Veloso, + “Ads”, de anúncios.  
> **Versão do documento:** 1.0 — MVP  
> **Status:** Planejamento  
> **Idioma da interface:** Português (Brasil)  
> **Público inicial:** pequenos comércios locais e operadores de tablets instalados em veículos.

---

## 1. Visão do produto

A VelosAds é uma plataforma de publicidade digital local que permite cadastrar anunciantes, organizar campanhas e distribuir imagens e vídeos para tablets conectados. O primeiro cenário de uso será um tablet Samsung Galaxy Tab A9+ instalado atrás do banco dianteiro de um veículo, voltado aos passageiros.

A plataforma terá duas experiências principais:

1. **Painel administrativo:** área privada usada pelo operador para gerenciar anunciantes, mídias, campanhas e dispositivos.
2. **Player:** aplicação pública e simplificada, executada no tablet em tela cheia, responsável por buscar uma playlist e reproduzir anúncios automaticamente.

O operador deve conseguir administrar a rede sem precisar acessar fisicamente o tablet a cada alteração de campanha.

## 2. Problema que o produto resolve

Comerciantes locais precisam de um canal simples para divulgar seus serviços a pessoas que circulam pela região. Ao mesmo tempo, o operador do veículo precisa de uma forma prática de selecionar anúncios, programar períodos de exibição e monitorar os tablets.

A VelosAds centraliza esse processo: o anunciante fornece o conteúdo ao operador; o operador configura a campanha; o dispositivo recebe a programação e reproduz os materiais.

## 3. Objetivos do MVP

- Ter uma aplicação web responsiva para administração em desktop, tablet e celular.
- Permitir autenticação de administradores.
- Cadastrar, consultar, editar e desativar anunciantes.
- Fazer upload e gerenciamento básico de imagens e vídeos.
- Criar campanhas com período de veiculação, status, duração e mídia associada.
- Registrar e ativar tablets por meio de código de pareamento.
- Entregar ao player a playlist válida para aquele dispositivo.
- Reproduzir anúncios em sequência, sem necessidade de toque do passageiro.
- Registrar eventos de reprodução para apresentar métricas básicas.
- Permitir que o player continue com a última playlist válida quando houver uma interrupção temporária de internet, desde que os arquivos estejam disponíveis localmente.

## 4. Fora do escopo do MVP

Os itens abaixo não devem atrasar a primeira versão funcional:

- Cobrança recorrente, emissão de nota fiscal e gateway de pagamento.
- Portal de autoatendimento para anunciantes.
- Aplicativo nativo Android completo.
- Bloqueio total do sistema operacional Android.
- Reconhecimento facial, áudio de ambiente, câmera ou qualquer identificação de passageiros.
- Geolocalização contínua do veículo.
- Inteligência artificial para criação ou segmentação de anúncios.
- Relatórios avançados de audiência ou garantia de que uma pessoa assistiu ao anúncio.

Esses itens podem ser avaliados em versões futuras, respeitando privacidade, legislação e viabilidade técnica.

## 5. Perfis e permissões

### 5.1 Administrador

É o operador da rede. Pode acessar todas as áreas administrativas, gerenciar usuários (quando esse módulo existir), anunciantes, mídias, campanhas, dispositivos e relatórios.

### 5.2 Dispositivo (player)

Não é um usuário humano. É uma identidade técnica vinculada a um tablet. Só pode consultar a configuração e a playlist autorizadas para si e enviar eventos de reprodução. Não pode acessar o painel administrativo.

### 5.3 Anunciante

No MVP, o anunciante é um cadastro gerenciado pelo administrador e não possui login próprio. O acesso de autoatendimento poderá ser adicionado no futuro.

## 6. Fluxos principais

### 6.1 Primeiro acesso do administrador

1. O administrador abre a aplicação web.
2. Informa e-mail e senha.
3. O backend valida as credenciais.
4. O backend cria uma sessão autenticada.
5. O frontend direciona para o dashboard.

### 6.2 Cadastro de anunciante

1. O administrador abre **Anunciantes**.
2. Seleciona **Novo anunciante**.
3. Informa nome comercial e dados de contato necessários.
4. Salva o cadastro.
5. O sistema confirma e exibe o anunciante na listagem.

Campos mínimos: nome comercial (obrigatório), nome do contato (opcional), telefone (opcional), e-mail (opcional), endereço ou região de atuação (opcional), observações internas (opcional) e status (ativo/inativo). Não coletar dados pessoais desnecessários.

### 6.3 Envio de mídia

1. O administrador abre **Biblioteca de mídia**.
2. Seleciona um arquivo permitido.
3. O frontend valida extensão e tamanho para melhorar a experiência.
4. O backend valida novamente o arquivo e solicita armazenamento no provedor de objetos.
5. O sistema salva metadados, duração e tipo de mídia.
6. A mídia fica disponível para uso em campanhas após o processamento/validação.

O arquivo binário não deve ser armazenado diretamente no banco de dados relacional.

### 6.4 Criação de campanha

1. O administrador escolhe um anunciante.
2. Define nome interno da campanha.
3. Seleciona uma ou mais mídias aprovadas.
4. Define data/hora de início e fim.
5. Define a duração de exibição quando aplicável, respeitando a duração do vídeo.
6. Define prioridade e dispositivos ou grupo de dispositivos de destino.
7. Salva como rascunho ou agenda a campanha.
8. O backend valida conflitos, datas, associação e status.
9. O player recebe a campanha na próxima sincronização.

### 6.5 Pareamento de dispositivo

1. O administrador abre **Dispositivos** e gera um código de ativação temporário.
2. O player exibe uma tela inicial com o código ou solicita o código de pareamento.
3. O administrador associa o código a um dispositivo e informa um nome/local operacional.
4. O backend troca o código temporário por uma credencial exclusiva do dispositivo.
5. O player guarda a credencial de forma segura, consulta sua configuração e passa a receber playlists.

O código de ativação deve expirar e ser de uso único. A credencial do dispositivo deve poder ser revogada pelo administrador.

### 6.6 Reprodução de anúncios

1. O player identifica o dispositivo.
2. Consulta a playlist autorizada.
3. Valida e prepara os arquivos de mídia.
4. Reproduz cada item na sequência definida.
5. Ao terminar ou falhar um item, tenta o próximo de acordo com as regras de fallback.
6. Registra o evento de reprodução com identificador da campanha, mídia, dispositivo, horário e resultado.
7. Sincroniza os eventos com o backend quando houver conexão.

## 7. Requisitos funcionais

### Autenticação e conta

- **RF-001:** permitir login de administrador com e-mail e senha.
- **RF-002:** permitir logout e encerramento da sessão.
- **RF-003:** proteger todas as rotas privadas no frontend e no backend.
- **RF-004:** armazenar senha usando hash forte; nunca armazenar senha em texto puro.
- **RF-005:** oferecer fluxo de recuperação de senha em etapa posterior, caso o MVP seja inicialmente operado por uma conta seed controlada.

### Dashboard

- **RF-010:** apresentar quantidade de campanhas ativas.
- **RF-011:** apresentar quantidade de anunciantes ativos.
- **RF-012:** apresentar reproduções registradas no período selecionado.
- **RF-013:** apresentar dispositivos online/offline com horário do último contato.
- **RF-014:** mostrar campanhas recentes e seus status.

### Anunciantes

- **RF-020:** listar anunciantes com busca e filtro por status.
- **RF-021:** cadastrar anunciante.
- **RF-022:** editar dados do anunciante.
- **RF-023:** ativar ou desativar anunciante.
- **RF-024:** impedir exclusão física quando existirem campanhas ou histórico vinculados; preferir desativação.

### Mídia

- **RF-030:** aceitar formatos permitidos definidos na configuração do sistema.
- **RF-031:** validar tipo MIME, extensão e tamanho no servidor.
- **RF-032:** apresentar prévia e metadados básicos da mídia.
- **RF-033:** permitir associar uma mídia a uma ou mais campanhas.
- **RF-034:** impedir uso em campanha de mídia marcada como inválida ou indisponível.
- **RF-035:** permitir arquivar mídia sem apagar eventos históricos.

### Campanhas

- **RF-040:** listar campanhas com busca e filtros.
- **RF-041:** criar e editar campanha.
- **RF-042:** associar campanha a um anunciante.
- **RF-043:** associar uma ou mais mídias.
- **RF-044:** definir início e fim da veiculação com fuso horário explícito.
- **RF-045:** definir prioridade e dispositivos de destino.
- **RF-046:** oferecer estados: rascunho, agendada, ativa, pausada, encerrada e arquivada.
- **RF-047:** calcular disponibilidade efetiva da campanha considerando status, datas, anunciante ativo e mídia válida.
- **RF-048:** pausar ou encerrar campanha sem apagar dados históricos.

### Dispositivos

- **RF-050:** cadastrar e listar dispositivos.
- **RF-051:** parear dispositivo com código temporário de uso único.
- **RF-052:** revogar a credencial de um dispositivo.
- **RF-053:** receber heartbeat periódico do player.
- **RF-054:** exibir estado online/offline baseado no último heartbeat e em um limite configurável.
- **RF-055:** vincular campanhas diretamente ou por grupos (grupos podem entrar em etapa posterior).
- **RF-056:** permitir que um dispositivo busque apenas sua configuração e playlist.

### Player e reprodução

- **RF-060:** oferecer interface de player em tela cheia e sem navegação administrativa.
- **RF-061:** carregar playlist remota após autenticação do dispositivo.
- **RF-062:** reproduzir mídias em sequência automaticamente.
- **RF-063:** respeitar janela de veiculação e status da campanha.
- **RF-064:** retomar a reprodução após erro recuperável.
- **RF-065:** manter a última playlist válida durante indisponibilidade temporária da API.
- **RF-066:** guardar ou disponibilizar os arquivos necessários para reprodução offline, com estratégia de cache e limites de armazenamento.
- **RF-067:** não exibir controles de reprodução acessíveis ao passageiro.
- **RF-068:** registrar início, conclusão, interrupção e falha de reprodução.
- **RF-069:** sincronizar eventos pendentes quando a conexão retornar.
- **RF-070:** apresentar um estado de contingência quando não houver conteúdo válido.

### Relatórios

- **RF-080:** mostrar contagem de reproduções registradas por campanha, mídia e dispositivo.
- **RF-081:** diferenciar evento iniciado, concluído e falha.
- **RF-082:** indicar que os números representam eventos técnicos do player, não pessoas únicas nem atenção comprovada.

## 8. Regras de negócio

- **RN-001:** apenas administradores autenticados podem alterar dados do painel.
- **RN-002:** um anunciante inativo não pode receber novas campanhas ativas.
- **RN-003:** uma campanha só é elegível para reprodução quando está ativa ou agendada dentro da janela de veiculação, o anunciante está ativo e existe ao menos uma mídia válida.
- **RN-004:** datas devem ser armazenadas em UTC e apresentadas no fuso `America/Sao_Paulo` na interface, salvo configuração explícita diferente.
- **RN-005:** o horário final da campanha é exclusivo para evitar ambiguidade no instante de encerramento.
- **RN-006:** campanhas pausadas não entram na playlist.
- **RN-007:** campanhas encerradas ou arquivadas não voltam à playlist automaticamente.
- **RN-008:** eventos de reprodução são históricos e não devem ser apagados quando uma campanha for pausada ou arquivada.
- **RN-009:** a credencial de dispositivo deve ser individual e revogável; não compartilhar um token entre tablets.
- **RN-010:** heartbeat e eventos devem ser idempotentes ou possuir identificadores únicos para reduzir duplicidade em tentativas de reenvio.
- **RN-011:** a duração de exibição não pode exceder a duração real do vídeo sem uma regra explícita de repetição ou corte.
- **RN-012:** o player não deve depender de interação do passageiro para continuar a playlist.
- **RN-013:** o player deve iniciar vídeos sem áudio por padrão. A reprodução com áudio exige decisão de produto, teste de usabilidade e configuração explícita.
- **RN-014:** o projeto não deve coletar imagem, voz, rosto, nome ou qualquer dado identificável de passageiros.
- **RN-015:** o painel deve distinguir claramente “dispositivo conectado” de “anúncio efetivamente reproduzido”.

## 9. Requisitos não funcionais

### Segurança

- Senhas com hash Argon2id ou bcrypt configurado com fator de custo adequado.
- Sessão web preferencialmente por cookie `HttpOnly`, `Secure` e `SameSite` apropriado, com proteção CSRF conforme a estratégia de autenticação.
- Segredos e chaves apenas em variáveis de ambiente/gerenciador de segredos; nunca versionados.
- Validação de entrada no frontend e obrigatoriamente no backend.
- Controle de acesso por papel e por propriedade do recurso.
- Rate limiting em login, pareamento e endpoints sensíveis.
- CORS restrito aos domínios da aplicação.
- Uploads com lista de tipos permitidos, limite de tamanho, validação MIME e nomes de arquivo gerados pelo servidor.
- Logs sem senhas, tokens, dados pessoais desnecessários ou conteúdo sensível.

### Desempenho e disponibilidade

- O dashboard deve carregar sem bloquear a interface enquanto busca métricas secundárias.
- O player deve priorizar reprodução estável e não fazer polling excessivo.
- O player deve usar timeout, retry com backoff e sincronização incremental.
- A aplicação deve funcionar em larguras de celular, tablet e desktop.
- O player deve ser tolerante a oscilações de rede e falhas isoladas de mídia.

### Acessibilidade

- HTML semântico (`header`, `nav`, `main`, `section`, `article`, `form`, `label`, `button`, `footer`) conforme o significado do conteúdo.
- Campos com rótulos associados, foco visível e navegação por teclado.
- Contraste suficiente e informação de status não transmitida apenas por cor.
- Botões com nomes acessíveis e áreas de toque adequadas.

### Privacidade e LGPD

- Coletar apenas os dados estritamente necessários para operação e contato comercial.
- Definir finalidade, base legal, prazo de retenção e canal para solicitações de titulares antes de operar em produção.
- Informar anunciantes sobre quais dados de contato serão armazenados.
- Não usar câmera, microfone ou rastreamento individual de passageiros no MVP.
- Definir política de retenção e exclusão/anonimização de dados históricos.

## 10. Arquitetura técnica proposta

### 10.1 Monorepo inicial

```text
velosads/
├── apps/
│   ├── admin/                 # React + Vite: painel administrativo
│   └── player/                # React + Vite/PWA: player de mídia
├── server/                    # Node.js + Express API
├── packages/
│   └── shared/                # constantes, schemas e utilitários compartilhados
├── docs/
│   ├── SPEC.md
│   └── DESIGN_SYSTEM.md
├── .env.example
├── .gitignore
└── README.md
```

A separação em dois frontends evita que rotas administrativas, componentes de gestão e dependências extras aumentem a superfície do player. Para um primeiro protótipo, os dois podem começar no mesmo projeto React com rotas separadas; a decisão deve ser revista antes de produção.

### 10.2 Stack

- **Admin:** React, Vite, JavaScript, SCSS e React Router DOM.
- **Player Web:** React, Vite, JavaScript, HTML5 Video e estratégia PWA/cache.
- **API:** Node.js e Express.
- **Banco:** PostgreSQL.
- **ORM:** Prisma.
- **Validação:** Zod ou solução equivalente, compartilhando contratos quando viável.
- **Autenticação administrativa:** sessão segura baseada em cookie ou JWT em cookie `HttpOnly`.
- **Dispositivos:** credencial por dispositivo, distinta da sessão de administrador.
- **Mídias:** armazenamento de objetos compatível com S3 ou provedor equivalente.
- **Deploy:** frontend estático/CDN, API em serviço Node e banco gerenciado.

### 10.3 Responsabilidades

**Frontend Admin:** renderização da interface, formulários, validação de experiência, navegação, estado de tela e consumo da API.

**Player:** autenticação do dispositivo, sincronização, cache, playlist, reprodução, heartbeat e envio de eventos.

**Backend:** autenticação e autorização, regras de negócio, persistência, emissão/revogação de credenciais, playlists, eventos e URLs de mídia autorizadas.

**PostgreSQL:** dados relacionais e histórico estruturado. Não armazena os arquivos de vídeo/imagem em si.

**Object Storage:** arquivos de mídia e, opcionalmente, derivados/miniaturas.

## 11. Modelo de dados inicial

Os nomes abaixo são nomes conceituais. O schema final do Prisma será criado e revisado durante a implementação.

### User

- `id` — UUID, PK
- `name` — nome do administrador
- `email` — único
- `passwordHash` — hash da senha
- `role` — inicialmente `ADMIN`
- `isActive` — boolean
- `createdAt`, `updatedAt`

### Advertiser

- `id` — UUID, PK
- `businessName` — nome comercial
- `contactName` — opcional
- `phone` — opcional
- `email` — opcional
- `serviceRegion` — opcional
- `notes` — opcional e interno
- `status` — `ACTIVE` ou `INACTIVE`
- `createdAt`, `updatedAt`

### MediaAsset

- `id` — UUID, PK
- `advertiserId` — FK opcional ou obrigatório conforme a regra de propriedade escolhida
- `title`
- `storageKey` — chave interna no Object Storage
- `mimeType`
- `mediaType` — `IMAGE` ou `VIDEO`
- `durationSeconds` — aplicável a vídeo
- `fileSizeBytes`
- `width`, `height` — opcionais
- `status` — `PROCESSING`, `READY`, `FAILED`, `ARCHIVED`
- `createdAt`, `updatedAt`

### Campaign

- `id` — UUID, PK
- `advertiserId` — FK
- `name`
- `description` — opcional
- `status` — `DRAFT`, `SCHEDULED`, `ACTIVE`, `PAUSED`, `ENDED`, `ARCHIVED`
- `startsAt`, `endsAt` — timestamps UTC
- `priority` — inteiro com intervalo definido pelo backend
- `createdAt`, `updatedAt`

### CampaignMedia

- `campaignId` — FK
- `mediaAssetId` — FK
- `position` — ordem na campanha/playlist
- `displayDurationSeconds` — opcional e validado
- chave única composta (`campaignId`, `mediaAssetId`)

### Device

- `id` — UUID, PK
- `name`
- `activationCodeHash` — apenas durante pareamento; guardar hash, nunca o código puro
- `deviceTokenHash` — hash da credencial ou referência a segredo gerenciado
- `status` — `PENDING`, `ACTIVE`, `REVOKED`
- `lastHeartbeatAt`
- `appVersion` — opcional
- `createdAt`, `updatedAt`

### DeviceCampaign

- `deviceId` — FK
- `campaignId` — FK
- chave única composta (`deviceId`, `campaignId`)

### PlaybackEvent

- `id` — UUID ou identificador idempotente, PK
- `deviceId` — FK
- `campaignId` — FK
- `mediaAssetId` — FK
- `eventType` — `STARTED`, `COMPLETED`, `INTERRUPTED`, `FAILED`
- `occurredAt` — horário informado pelo player
- `receivedAt` — horário recebido pela API
- `playbackSessionId` — identificador da tentativa de reprodução
- `metadata` — JSON limitado a dados técnicos não sensíveis

### Relações principais

- Um anunciante possui muitas campanhas e mídias.
- Uma campanha pertence a um anunciante.
- Uma campanha possui muitas mídias por meio de `CampaignMedia`.
- Uma campanha pode estar vinculada a vários dispositivos por meio de `DeviceCampaign`.
- Um dispositivo gera muitos eventos de reprodução.
- Uma mídia pode aparecer em várias campanhas.

## 12. API REST inicial

Prefixo: `/api/v1`

### Administração

| Método | Endpoint | Objetivo |
|---|---|---|
| POST | `/auth/login` | Login de administrador |
| POST | `/auth/logout` | Encerrar sessão |
| GET | `/auth/me` | Consultar usuário autenticado |
| GET | `/dashboard/summary` | Métricas resumidas |
| GET/POST | `/advertisers` | Listar/criar anunciantes |
| GET/PATCH | `/advertisers/:id` | Consultar/editar anunciante |
| POST | `/advertisers/:id/deactivate` | Desativar anunciante |
| GET/POST | `/media` | Listar/iniciar cadastro de mídia |
| GET | `/media/:id` | Consultar metadados da mídia |
| POST | `/media/:id/complete-upload` | Finalizar upload e validar processamento |
| GET/POST | `/campaigns` | Listar/criar campanhas |
| GET/PATCH | `/campaigns/:id` | Consultar/editar campanha |
| POST | `/campaigns/:id/pause` | Pausar campanha |
| POST | `/campaigns/:id/activate` | Ativar campanha após validações |
| GET/POST | `/devices` | Listar/criar dispositivos pendentes |
| POST | `/devices/:id/activation-code` | Gerar código temporário |
| POST | `/devices/:id/revoke` | Revogar dispositivo |
| GET | `/reports/playback` | Consultar eventos agregados |

### Player / dispositivo

| Método | Endpoint | Objetivo |
|---|---|---|
| POST | `/devices/pair` | Trocar código por credencial do dispositivo |
| GET | `/player/config` | Consultar configuração autorizada |
| GET | `/player/playlist` | Buscar playlist atual |
| POST | `/player/heartbeat` | Informar presença e versão |
| POST | `/player/events/batch` | Enviar eventos pendentes em lote |

Todos os endpoints de player, exceto pareamento, exigem credencial de dispositivo válida. A API deve validar a identidade do dispositivo e nunca confiar em `deviceId` enviado livremente pelo cliente como prova de autorização.

## 13. Sincronização, offline e reprodução

- O player deve consultar a playlist em intervalo configurável e também poder solicitar atualização após reconexão.
- A API deve retornar uma versão ou `ETag` da playlist para evitar baixar dados sem alteração.
- O player deve manter a última playlist válida e os arquivos necessários conforme uma política de cache com limite de espaço.
- A sincronização de arquivos deve ser separada da sincronização de metadados.
- Eventos pendentes devem ser armazenados localmente até confirmação da API.
- Cada evento deve possuir ID único para deduplicação no servidor.
- Falhas de rede não devem interromper um vídeo que já está disponível localmente.
- A política de armazenamento deve remover mídias antigas que não sejam mais necessárias, sem apagar eventos ainda não sincronizados.
- A recuperação de falhas deve usar retry com backoff e evitar loops rápidos.

**Limitação do navegador:** autoplay de vídeo pode depender das regras do navegador, especialmente quando há áudio. O MVP deve iniciar sem áudio e validar o comportamento no Galaxy Tab A9+ e no navegador escolhido antes de considerar o player pronto para operação.

## 14. Modo quiosque Android — etapa posterior

Uma página web/PWA pode ocultar a navegação dentro da própria aplicação e usar tela cheia, mas não garante o bloqueio da barra do sistema, saída do navegador, troca de aplicativos ou acesso às configurações Android.

A implantação real de quiosque deve ser avaliada separadamente:

1. **Teste inicial:** PWA em tela cheia e fixação de tela Android para validar o fluxo de reprodução.
2. **Quiosque gerenciado:** estudar Android Enterprise/Lock Task Mode, com o player autorizado para execução dedicada.
3. **Samsung Knox:** verificar compatibilidade, licenças e requisitos do modelo/dispositivo antes de definir a gestão centralizada.
4. **Aplicativo dedicado:** avaliar wrapper nativo Android (por exemplo, Kotlin ou solução híbrida) para iniciar o player em modo apropriado e integrar com o gerenciamento do dispositivo.

O tablet usado para dirigir e outros fins pode exigir uma estratégia multiapp, em vez de quiosque de aplicativo único. O bloqueio não deve ser instalado no dispositivo de produção sem plano de saída, recuperação e suporte.

## 15. Segurança operacional e qualidade

- Manter `ADMIN` e `DEVICE` como domínios de autorização distintos.
- Rotacionar e revogar credenciais de dispositivo.
- Usar URLs assinadas e expiráveis para baixar mídias privadas, quando aplicável.
- Não embutir credenciais de administrador no player.
- Adicionar health checks e logs estruturados no backend.
- Implementar testes unitários para regras de elegibilidade de campanhas.
- Implementar testes de integração para autenticação, pareamento, playlist e eventos.
- Implementar testes ponta a ponta para login, cadastro, campanha e reprodução simulada.
- Testar landscape e portrait, conexão instável, reinício do tablet, mídia inválida e falta de espaço local.

## 16. Critérios de aceite do MVP

O MVP será considerado demonstrável quando:

1. O administrador conseguir entrar e sair do painel.
2. Conseguir cadastrar, editar e desativar um anunciante.
3. Conseguir cadastrar ao menos uma mídia válida.
4. Conseguir criar, agendar, ativar e pausar uma campanha.
5. Conseguir parear um tablet com código temporário.
6. O tablet conseguir buscar sua playlist autenticada.
7. O player reproduzir os anúncios automaticamente em sequência e sem controles visíveis.
8. Uma campanha fora da janela ou pausada não aparecer na playlist.
9. A API receber eventos de reprodução e exibi-los no relatório básico.
10. O player continuar a última playlist válida após uma interrupção breve de rede, se os arquivos estiverem em cache.
11. O painel funcionar em desktop, tablet e celular sem perda de conteúdo ou funcionalidade essencial.
12. Nenhum dado de passageiro ser coletado pelo produto.

## 17. Plano de desenvolvimento por etapas

### Etapa 0 — Preparação

- Criar repositório `velosads`.
- Adicionar este SPEC e o DESIGN_SYSTEM.
- Configurar README, `.gitignore` e `.env.example`.
- Definir padrão de commits e branches.

### Etapa 1 — Fundamentos do frontend

- Configurar React + Vite + JavaScript + SCSS.
- Configurar rotas e layouts semânticos.
- Criar componentes compartilhados.
- Construir páginas de login, dashboard, anunciantes, mídia, campanhas e dispositivos com dados de demonstração.

### Etapa 2 — Backend e banco

- Configurar Express e PostgreSQL.
- Configurar Prisma e migrations.
- Criar autenticação, autorização e validação.
- Implementar endpoints de anunciantes e campanhas.

### Etapa 3 — Upload e distribuição de mídia

- Integrar Object Storage.
- Criar fluxo seguro de upload.
- Criar playlist por dispositivo.
- Implementar pareamento e revogação.

### Etapa 4 — Player web

- Criar interface de ativação.
- Criar reprodução automática.
- Implementar sincronização, cache e eventos.
- Testar no Galaxy Tab A9+.

### Etapa 5 — Operação e quiosque

- Configurar tablet para testes.
- Avaliar fixação de tela e modo gerenciado.
- Documentar recuperação e procedimentos operacionais.

### Etapa 6 — Publicação e portfólio

- Fazer deploy de homologação.
- Gravar demonstração do fluxo completo.
- Publicar README técnico e imagens sem dados reais de clientes.
- Escrever publicação no LinkedIn explicando problema, arquitetura, decisões e aprendizados.

## 18. Decisões em aberto antes de produção

- Provedor definitivo de Object Storage.
- Limite máximo de tamanho e duração de mídia.
- Formatos e codecs suportados pelo tablet escolhido.
- Intervalo de heartbeat e sincronização.
- Política de cache e espaço reservado no tablet.
- Estratégia de autenticação web definitiva.
- Modelo de implantação Android (PWA, wrapper ou gerenciamento corporativo).
- Regras comerciais, preços, contratos e responsabilidades com anunciantes.
- Política de privacidade, retenção e resposta a solicitações LGPD.

## 19. Premissas importantes

- O primeiro dispositivo-alvo é o Samsung Galaxy Tab A9+ citado pelo responsável pelo projeto.
- O tablet fica voltado aos passageiros, atrás do banco dianteiro.
- O motorista não deve operar o painel ou interagir com o player durante a condução.
- Campanhas e anunciantes iniciais serão administrados pelo operador.
- Dados de métricas apresentados em protótipos são exemplos, não dados reais.
- A plataforma não é afiliada à Uber e não deve usar marca, identidade visual ou alegar endosso da Uber sem autorização.

---

**Documento vivo:** decisões tomadas durante a implementação devem ser atualizadas neste arquivo. Quando uma decisão mudar arquitetura, regra de negócio ou critério de aceite, registrar o motivo e a data da alteração.
