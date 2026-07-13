# Roadmap: Harmonic Music

**Granularity:** coarse  
**Phases:** 5  
**Last updated:** 2026-07-13

---

## Phases

- [x] **Phase 1: Motor Harmônico e Estrutura Base** — Cálculo correto e exibição funcional dos sete graus do campo harmônico em tempo real.
- [x] **Phase 2: UI/UX e Componentes Visuais** — Interface sofisticada, responsiva, com seletor, navegação, splash screen e tema dark mode.
- [x] **Phase 3: Biblioteca e Persistência** — Salvar, visualizar, recarregar e excluir campos harmônicos com persistência local confiável.
- [x] **Phase 4: Perfil e Integrações Nativas** — Perfil local com nome e foto, usando capacidades nativas do dispositivo.
- [ ] **Phase 5: Build e Entrega** — Site responsivo e APK Android via EAS Build.

---

## Phase Details

### Phase 1: Motor Harmônico e Estrutura Base

**Objective:** Entregar o cálculo correto e a exibição funcional dos sete graus do campo harmônico em tempo real, a partir da seleção de nota, acidente e modo.

**Dependencies:** Nenhuma (fase inicial).

**Mapped Requirements:** HARM-01, HARM-02, HARM-03, HARM-04, HARM-05

**UI hint:** yes

**Success Criteria (user-observable):**
1. Ao selecionar qualquer nota + acidente + modo, os 7 acordes aparecem em até 300 ms.
2. Cada card de acorde mostra grau romano, cifra e qualidade sem truncamento.
3. Campo harmônico de C maior, G maior, A menor e E menor corresponde à tabela musical de referência.
4. Alternar entre maior/menor atualiza a exibição sem erro ou flash visível.

---

## Phase 2: UI/UX e Componentes Visuais

**Objective:** Criar uma interface visualmente sofisticada, responsiva e alinhada à identidade musical, incluindo seletor, navegação, splash screen e tema dark mode.

**Dependencies:** Phase 1 (motor harmônico funcional).

**Mapped Requirements:** HARM-06, NAV-01, NAV-02, NAV-03, NAV-04

**UI hint:** yes

**Success Criteria (user-observable):**
1. O seletor exibe os nomes Dó, Ré, Mi, Fá, Sol, Lá, Si com símbolos ♯, ♭, ♮ corretos.
2. Splash screen animada é exibida por ~2,5 s ao abrir o app.
3. Navegação inferior permite trocar entre Home, Biblioteca e Perfil sem travamento.
4. Layout adapta-se visualmente entre desktop web e celular Android sem quebra de elementos.
5. Interface permanece em dark mode com detalhes dourados/roxo e glassmorphism.

---

## Phase 3: Biblioteca e Persistência

**Objective:** Permitir que o usuário salve, visualize, recarregue e exclua campos harmônicos em uma biblioteca pessoal, com persistência local confiável.

**Dependencies:** Phase 1 (campo harmônico para salvar), Phase 2 (telas de Biblioteca e navegação).

**Mapped Requirements:** BIBL-01, BIBL-02, BIBL-03, BIBL-04, BIBL-05

**UI hint:** yes

**Success Criteria (user-observable):**
1. Usuário salva uma progressão com nome da música e link opcional e ela aparece na lista.
2. Após fechar e reabrir o app, a biblioteca permanece intacta.
3. Usuário carrega uma progressão salva e o campo harmônico correspondente é restaurado na Home.
4. Usuário exclui uma progressão e ela desaparece imediatamente da lista.
5. Links inválidos ou maliciosos não quebram o salvamento.

---

## Phase 4: Perfil e Integrações Nativas

**Objective:** Adicionar perfil de usuário local com nome e foto, aproveitando capacidades nativas do dispositivo para personalização.

**Dependencies:** Phase 2 (tela de Perfil e navegação), Phase 3 (persistência local estabelecida).

**Mapped Requirements:** PERF-01, PERF-02, PERF-03

**UI hint:** yes

**Success Criteria (user-observable):**
1. Usuário digita um nome de perfil e ele é exibido na tela Perfil.
2. Usuário escolhe uma foto da galeria e a foto aparece no perfil.
3. Nome e foto persistem após fechar e reabrir o app.
4. A solicitação de permissão da galeria ocorre apenas quando necessário.

---

## Phase 5: Build e Entrega

**Objective:** Garantir que o app seja entregável como site responsivo e como APK Android, finalizando a configuração de build.

**Dependencies:** Phase 1-4 (funcionalidades principais completas e estáveis).

**Mapped Requirements:** BUILD-01, BUILD-02

**UI hint:** no

**Success Criteria (user-observable):**
1. App roda como site responsivo em navegador moderno sem erros de console críticos.
2. APK Android é gerado com sucesso via EAS Build.
3. APK instalado abre e executa as fases 1-4 sem crash nas validações de fumaça.
4. Tamanho do APK está dentro de um limite aceitável (< 50 MB como referência).

---

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Motor Harmônico e Estrutura Base | 1/1 | Concluído | 2026-07-13 |
| 2. UI/UX e Componentes Visuais | 1/1 | Concluído | 2026-07-13 |
| 3. Biblioteca e Persistência | 1/1 | Concluído | 2026-07-13 |
| 4. Perfil e Integrações Nativas | 1/1 | Concluído | 2026-07-13 |
| 5. Build e Entrega | 0/1 | Em progresso | - |

---

## Notas de Execução

- NativeWind 4 foi removido do projeto devido a incompatibilidades com Expo 52 / React Native 0.76 no ambiente Windows. A estilização foi reescrita com `StyleSheet` puro, preservando o visual dark mode com detalhes dourados/roxo.
- A splash screen usa `lottie-react-native` no mobile e `@lottiefiles/dotlottie-react` na web, separadas por arquivos `.tsx` e `.web.tsx`.
- O build web foi validado sem erros de TypeScript e sem erros críticos de bundling.

---
*Roadmap created: 2026-07-13*
