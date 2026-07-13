# Requisitos: Harmonic Music

**Definidos:** 2026-07-13
**Valor Central:** Qualquer pessoa que seleciona uma nota, acidente e modo vê instantaneamente os sete acordes do campo harmônico de forma clara e elegante.

## Requisitos v1

### Campo Harmônico

- [ ] **HARM-01**: Usuário pode selecionar a nota raiz (C, D, E, F, G, A, B) por meio de um seletor visual.
- [ ] **HARM-02**: Usuário pode escolher o acidente: natural (♮), sustenido (♯) ou bemol (♭).
- [ ] **HARM-03**: Usuário pode alternar entre os modos maior e menor.
- [ ] **HARM-04**: O campo harmônico é recalculado e exibido em tempo real a cada mudança de seleção.
- [ ] **HARM-05**: Cada acorde é exibido com grau romano, cifra e qualidade (Maior, Menor, Diminuto).
- [ ] **HARM-06**: A notação musical usa símbolos corretos (♯, ♭, ♮) e nomes em português (Dó, Ré, Mi, Fá, Sol, Lá, Si) no seletor.

### Biblioteca

- [ ] **BIBL-01**: Usuário pode salvar o campo harmônico atual com nome da música e link opcional do YouTube/Spotify.
- [ ] **BIBL-02**: Usuário pode visualizar todas as progressões salvas em uma lista.
- [ ] **BIBL-03**: Usuário pode carregar uma progressão salva de volta para a tela Home.
- [ ] **BIBL-04**: Usuário pode excluir uma progressão salva.
- [ ] **BIBL-05**: Os dados da biblioteca persistem entre sessões no dispositivo/navegador.

### Perfil

- [ ] **PERF-01**: Usuário pode definir um nome de perfil.
- [ ] **PERF-02**: Usuário pode selecionar uma foto de perfil da galeria do dispositivo.
- [ ] **PERF-03**: Os dados do perfil persistem entre sessões.

### Navegação e Experiência

- [ ] **NAV-01**: App exibe uma animação de splash screen com tema musical por ~2,5 segundos ao abrir.
- [ ] **NAV-02**: Navegação inferior permite alternar entre Home, Biblioteca e Perfil.
- [ ] **NAV-03**: Layout é responsivo e funciona bem em mobile e desktop web.
- [ ] **NAV-04**: Interface segue dark mode por padrão com detalhes em dourado/roxo e glassmorphism sutil.

### Build e Entrega

- [ ] **BUILD-01**: App roda como site responsivo no navegador.
- [ ] **BUILD-02**: App pode ser gerado como APK Android via EAS Build.

## Requisitos v2

### Melhorias na Biblioteca

- **BIBL-06**: Usuário pode favoritar progressões.
- **BIBL-07**: Usuário pode exportar/importar a biblioteca como JSON.

### Teoria Musical

- **HARM-07**: App exibe o modo relativo automaticamente.
- **HARM-08**: App sugere progressões comuns (I–V–vi–IV etc.) baseadas no campo atual.

### Integrações

- **PERF-04**: Usuário pode compartilhar progressão como texto/JSON localmente.

## Fora do Escopo

| Funcionalidade | Motivo |
|----------------|--------|
| Backend / sincronização na nuvem | MVP local-first; nuvem exige backend, autenticação e LGPD. |
| Login / autenticação | Aumenta atrito e não agrega ao valor central do campo harmônico. |
| Compartilhamento público de campos harmônicos | Exige backend, links públicos e moderação. |
| Player de áudio das notas/acordes | Complexidade multiplataforma e licenciamento fora do MVP. |
| Versão iOS | Foco inicial em web + Android; iOS pode ser adicionado futuramente. |
| Editor de partituras | Fora do escopo do app; existem soluções especializadas superiores. |
| Reconhecimento de áudio por microfone | Alta complexidade e precisão instável; não justifica no MVP. |

## Rastreabilidade

| Requisito | Fase | Status |
|-----------|------|--------|
| HARM-01 | Fase 1 | Pending |
| HARM-02 | Fase 1 | Pending |
| HARM-03 | Fase 1 | Pending |
| HARM-04 | Fase 1 | Pending |
| HARM-05 | Fase 1 | Pending |
| HARM-06 | Fase 2 | Pending |
| BIBL-01 | Fase 3 | Pending |
| BIBL-02 | Fase 3 | Pending |
| BIBL-03 | Fase 3 | Pending |
| BIBL-04 | Fase 3 | Pending |
| BIBL-05 | Fase 3 | Pending |
| PERF-01 | Fase 4 | Pending |
| PERF-02 | Fase 4 | Pending |
| PERF-03 | Fase 4 | Pending |
| NAV-01 | Fase 2 | Pending |
| NAV-02 | Fase 2 | Pending |
| NAV-03 | Fase 2 | Pending |
| NAV-04 | Fase 2 | Pending |
| BUILD-01 | Fase 5 | Pending |
| BUILD-02 | Fase 5 | Pending |

**Cobertura:**
- Requisitos v1: 20 total
- Mapeados para fases: 20
- Não mapeados: 0 ✓

---
*Requisitos definidos: 2026-07-13*
*Última atualização: 2026-07-13 após criação do ROADMAP.md e verificação da rastreabilidade*
