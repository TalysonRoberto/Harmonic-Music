# Pesquisa de Armadilhas

**Domínio:** Aplicativo React Native + Expo de teoria musical (campo harmônico), persistência local e build híbrido web/APK Android.
**Pesquisado:** 2026-07-13
**Confiança:** HIGH

## Armadilhas Críticas

### Armadilha 1: Campo harmônico incorreto para notas com acidentes

**O que dá errado:**
A seleção de nota raiz com sustenido ou bemol gera campo harmônico com acidentes duplos, notas fora da tonalidade ou ordem de graus errada (ex.: F# maior exibindo acordes com notas naturais misturadas).

**Por que acontece:**
Tonal.js usa nomes de nota canônicos (`F#`, `Gb`, `Bbb`). Desenvolvedores costumam concatenar strings da UI (`nota` + `acidente`) em vez de usar `Note.fromMidi`, `Key.majorKey()` ou `Key.minorKey()` corretamente. Além disso, confundir modo maior com relativo menor (C maior vs. A menor) gera sétimos e qualidades de acorde diferentes.

**Como evitar:**
- Sempre construir a nota via `Note.get(nota + acidente)` e validar com `Note.pitchClass`.
- Usar `Key.majorKey(tonica)` e `Key.minorKey(tonica)` do Tonal.js; nunca implementar escala diatônica manualmente.
- Mapear a exibição para notas preferenciais: usar `KeySignature` ou `Note.simplify` para evitar acidentes duplos.
- Criar testes unitários para todas as 30 tonais comuns (C, C#, Cb, D, D#, Db, ..., B) comparando contra tabela de referência musical.

**Sinais de alerta:**
- Acordes exibidos com notas como `E#`, `B#`, `Fb`, `Cbb` sem intenção didática.
- Setimo grau em modo maior aparecendo como acorde diminuto com nota errada.
- Usuário seleciona D# maior e vê acordes confusos em vez de Eb maior equivalente.

**Fase para abordar:**
Fase 1 — Motor harmônico e estrutura. Deve existir antes de qualquer UI de exibição.

---

### Armadilha 2: Quebra de layout web vs. mobile por unidades absolutas

**O que dá errado:**
O app fica perfeito no simulador Android mas quebra no navegador desktop (campos harmônicos cortados, seletores gigantes, texto truncado) ou vice-versa.

**Por que acontece:**
NativeWind/Tailwind funciona em ambas plataformas, mas dimensões de tela, densidade de pixels e comportamento de `SafeAreaView` diferem. Desenvolvedores usam `width: 360`, `height: 100` fixos ou `vw`/`vh` sem testar responsividade.

**Como evitar:**
- Usar classes responsivas do NativeWind (`md:`, `lg:`, `web:`) e `Dimensions` apenas quando necessário.
- Envolver telas em `SafeAreaView` e respeitar `useWindowDimensions`.
- Testar em três viewports: mobile (375px), tablet (768px), desktop web (1280px).
- Evitar `Platform.OS === 'web'` como gambiarra; preferir estilos condicionais declarativos.

**Sinais de alerta:**
- Uso frequente de `Platform.select` ou `if (Platform.OS === 'web')`.
- Componentes com valores fixos de `width`/`height` em pixels.
- Splash screen ou animação Lottie cobrindo botões em uma plataforma.

**Fase para abordar:**
Fase 2 — UI/UX e componentes visuais. Definir tokens de layout e breakpoints antes de estilizar telas.

---

### Armadilha 3: Perda de dados da biblioteca após atualização do app

**O que dá errado:**
Progressões salvas somem após reinstalação do APK ou limpeza do navegador. AsyncStorage é apagado sem backup.

**Por que acontece:**
AsyncStorage (e `localStorage` na web via Expo) é volátil: reinstalação do app, limpeza de cache ou atualização via EAS OTA pode invalidar schema. Desenvolvedores confiam nele como banco de verdade.

**Como evitar:**
- Versionar schema de storage (`storage-v1`, `storage-v2`) e ter função de migração.
- Nunca armazenar objetos complexos sem JSON.parse seguro com Zod ou validação de schema.
- Exportar/importar biblioteca como JSON para compartilhamento futuro — mesmo que fora do MVP, a estrutura deve permitir.
- Documentar para o usuário que dados são locais (não há nuvem).

**Sinais de alerta:**
- `JSON.parse(storageValue)` sem try/catch.
- Sem chave de versão no storage.
- Estrutura de progressão muda sem migrar dados existentes.

**Fase para abordar:**
Fase 3 — Biblioteca e persistência. Testar ciclo de vida completo: salvar, fechar app, reabrir, atualizar schema simulada.

---

### Armadilha 4: Build EAS quebra por plugin nativo ou asset faltando

**O que dá errado:**
App funciona no Expo Go/desenvolvimento, mas o `eas build` falha ou o APK trava na splash screen.

**Por que acontece:**
Expo Image Picker e Lottie precisam de configuração nativa. Expo Go abstrai isso, mas builds EAS exigem `app.json`/`app.config.js` corretos. Assets de splash screen com dimensões erradas também quebram o build.

**Como evitar:**
- Usar `expo-splash-screen` com asset PNG/SVG nas dimensões recomendadas (1242x2438 ou 1024x1024 para ícone).
- Configurar `plugins` de `expo-image-picker` no `app.json` se necessário (permissões Android).
- Executar `npx expo prebuild --clean` localmente antes do EAS Build para detectar problemas.
- Fazer build de preview (`eas build --profile preview`) antes da produção.

**Sinais de alerta:**
- Build funciona só com `expo start`, nunca com `eas build`.
- App congela na splash screen sem logs.
- Permissão de câmera/galeria negada mesmo após aceitar.

**Fase para abordar:**
Fase 5 — Build e entrega. Configurar EAS Build logo após a Fase 2 para detectar problemas nativos cedo.

---

### Armadilha 5: Notação musical incorreta na UI (símbolos ♯ e ♭)

**O que dá errado:**
Símbolos musicais aparecem como caracteres estranhos (`#`, `b` em vez de ♯/♭) ou fontes não renderizam consistentemente entre Android e web.

**Por que acontece:**
Dispositivos Android têm conjuntos de fonte variados. Renderização de Unicode musical pode falhar. Usar `#` e `b` como texto prejudica a credibilidade do app para músicos.

**Como evitar:**
- Usar uma fonte customizada (ex.: `Inter`, `Roboto` ou fonte musical) carregada via `expo-font`.
- Incluir glifos ♯ (U+266F), ♭ (U+266D) e ♮ (U+266E) e testar em dispositivos reais.
- Ter fallback: se fonte não carregar, exibir texto "#"/"b" temporariamente, mas nunca como padrão.

**Sinais de alerta:**
- Texto com "?" ou quadrado em vez de símbolo.
- Diferença visual entre web e Android para mesma nota.

**Fase para abordar:**
Fase 2 — UI/UX e componentes visuais. Definir sistema tipográfico logo no início.

---

## Padrões de Dívida Técnica

Atalhos que parecem razoáveis mas criam problemas a longo prazo.

| Atalho | Benefício Imediato | Custo a Longo Prazo | Quando É Aceitável |
|--------|--------------------|---------------------|--------------------|
| Persistência apenas em AsyncStorage sem backend | MVP funciona offline imediatamente; sem custo de infra. | Dados não sincronizam entre dispositivos; perda ao trocar de aparelho. | Aceitável no MVP. Deve haver plano de exportação/importação para migração futura. |
| Implementar telas em um único arquivo (`index.tsx`) | Velocidade inicial de prototipagem. | Difícil manter, testar e adicionar navegação. | Aceitável na Fase 1 (prova de conceito). Refatorar para rotas do Expo Router na Fase 2. |
| Lottie via URL remoto | Não precisa embutir arquivo pesado no bundle. | App offline não exibe animação; depende de conectividade. | Nunca para splash screen. Aceitável apenas para animações secundárias online. |
| Tipagem fraca nos dados de progressão (`any`) | Menos código inicial. | Bugs de schema silenciosos, dificuldade de migração. | Nunca. Usar Zod ou interface TypeScript desde o início. |
| Testes apenas manuais no Expo Go | Economia de tempo no MVP. | Regressões em campo harmônico e persistência passam despercebidas. | Aceitável na Fase 1. Adotar testes unitários no motor harmônico a partir da Fase 2. |
| Estilos inline esporádicos | Resolve rápido um alinhamento específico. | Inconsistência visual e dificuldade de manter tema. | Nunca. Sempre usar classes do NativeWind/tokens do tema. |

## Armadilhas de Integração

Erros comuns ao conectar a serviços externos e recursos nativos.

| Integração | Erro Comum | Abordagem Correta |
|------------|------------|-------------------|
| Expo Image Picker | Não declarar permissões Android no `app.json` ou usar API antiga. | Usar `expo-image-picker` >= 14; declarar `READ_MEDIA_IMAGES`/`CAMERA` conforme SDK; testar em build real. |
| Lottie | Carregar animação da web ou usar formato Lottie não suportado. | Embutir JSON Lottie local; validar com `lottie-react-native` e testar na splash screen. |
| Expo Router (web) | Links diretos para rotas quebram ao recarregar página no navegador. | Configurar `scheme` e exportação estática (`output: 'static'`) para web; testar reload de URL. |
| EAS Build | Depender apenas do Expo Go durante desenvolvimento. | Rodar `eas build --profile preview` semanalmente; testar APK em dispositivo físico. |

## Armadilhas de Performance

Padrões que funcionam em pequena escala mas falham com o crescimento do uso.

| Armadilha | Sintomas | Prevenção | Quando Quebra |
|-----------|----------|-----------|---------------|
| Recálculo do campo harmônico a cada render | UI lenta ao alternar notas rapidamente; frames dropados. | Memoizar com `useMemo` baseado em `[nota, acidente, modo]`; nunca recalcular em render secundária. | Quebra na primeira interação se houver animação Lottie simultânea. |
| Lista de progressões sem virtualização | Biblioteca com 50+ itens trava ao rolar. | Usar `FlashList` ou `FlatList` com `keyExtractor` e altura estimada; não renderizar tudo de uma vez. | Quebra com ~30 progressões em dispositivos de entrada. |
| Splash screen com animação Lottie pesada | Tempo de abertura alto; ANR em Androids antigos. | Otimizar JSON Lottie (<= 200KB); pré-carregar fontes; limitar duração a 2-3s. | Quebra em Android 8 ou dispositivos com <3GB RAM. |
| Assets de imagem não otimizados | Bundle APK grande (>60MB); carregamento lento na web. | Usar PNG/WebP otimizados; evitar imagens 4K; usar `expo-asset` e cache. | Quebra na distribuição e na primeira abertura web. |
| Renderização condicional por `Platform.OS` em loops | Jank ao renderizar listas em uma plataforma. | Extruir diferenças em componentes pequenos e memoizados; evitar verificações dentro de loops. | Quebra ao exibir biblioteca com muitos itens. |

## Erros de Segurança

Problemas de segurança específicos do domínio além da segurança web geral.

| Erro | Risco | Prevenção |
|------|-------|-----------|
| Injeção via link do YouTube/Spotify salvo | Abertura de URL maliciosa quando usuário toca no link da progressão. | Validar URLs com regex estrita (`youtube.com`, `youtu.be`, `open.spotify.com`); usar `Linking.openURL` apenas após validação. |
| Dados sensíveis no AsyncStorage sem criptografia | Nome/foto do perfil podem ser lidos por outros apps em Android rooted. | No MVP, aceitar risco, mas nunca armazenar tokens/senhas; documentar limitação. |
| Build com `development` flag em produção | Expo Update ou logs expõem informações internas. | Usar `eas build --profile production`; verificar `expo.extra` não contém segredos. |

## Armadilhas de UX

Erros comuns de experiência do usuário neste domínio.

| Armadilha | Impacto no Usuário | Melhor Abordagem |
|-----------|-------------------|------------------|
| Notação inconsistente (C# vs Db) | Músico não reconhece a tonalidade esperada. | Definir preferência de notação no perfil (sustenidos ou bemóis) e aplicar em todo o app. |
| Falta de feedback ao salvar progressão | Usuário não sabe se salvou ou não. | Toast/snackbar de confirmação; botão com estado de loading e ícone de sucesso. |
| Seletor de nota pequeno demais | Erros de toque; frustração em telas pequenas. | Usar botões grandes (>= 48x48dp), espaçamento adequado e scroll se necessário. |
| Splash screen muito longa | Usuário acha que o app travou. | Máximo 2-3s; permitir toque para pular; mostrar loading apenas se necessário. |
| Biblioteca sem busca/filtro | Difícil encontrar progressão salva. | Ordenar por data de criação; adicionar busca por nome da música na Fase 3 ou 4. |
| Campo harmônico estático sem destaque | Usuário não entende qual acorde é o tônico. | Destacar I, IV, V; usar cores consistentes para graus. |

## Checklist "Parece Pronto Mas Não Está"

Coisas que parecem completas mas estão faltando peças críticas.

- [ ] **Campo harmônico:** Frequentemente falta teste para todas as tonais com acidentes — verificar tabela de C, C#, Db, D, D#, Eb, ..., B.
- [ ] **Persistência:** Frequentemente falta validação de schema e migração — verificar `try/catch` em toda leitura/escrita do AsyncStorage.
- [ ] **Splash screen:** Frequentemente falta teste em dispositivo real e build EAS — verificar se animação Lottie não trava o app.
- [ ] **Image picker:** Frequentemente falta permissão no Android — verificar `app.json` e testar em APK assinado.
- [ ] **Web responsivo:** Frequentemente falta teste em desktop — verificar layout em 1280px e recarregamento de rotas.
- [ ] **Notação musical:** Frequentemente faltam símbolos ♯/♭/♮ corretos — verificar em dispositivos Android de baixa gama.
- [ ] **Offline:** Frequentemente falta garantia de funcionamento sem internet — verificar splash screen e assets locais.
- [ ] **Acessibilidade:** Frequentemente faltam labels para leitores de tela — verificar `accessibilityLabel` nos seletores de nota/modo.
- [ ] **Feedback de ação:** Frequentemente falta confirmação ao salvar/excluir — verificar toast ou snackbar em todas as ações destrutivas.
- [ ] **Backup de dados:** Frequentemente falta exportação da biblioteca — verificar se é possível recuperar dados ao trocar de aparelho.

## Estratégias de Recuperação

Quando armadilhas ocorrem apesar da prevenção, como se recuperar.

| Armadilha | Custo de Recuperação | Passos de Recuperação |
|-----------|----------------------|----------------------|
| Campo harmônico incorreto | MEDIUM | Criar suite de testes com tabela musical de referência; corrigir função de cálculo; revalidar todas as tonais. |
| Perda de dados da biblioteca | HIGH | Implementar exportação/importação JSON; adicionar versionamento de schema; comunicar limitação ao usuário. |
| Build EAS quebrando | MEDIUM | Rodar `expo prebuild --clean`; revisar `app.json` e plugins; usar build preview para isolar problema. |
| Layout quebrado em web | LOW | Adicionar breakpoints do NativeWind; testar em viewports alvo; substituir dimensões fixas por classes responsivas. |
| Performance ruim na biblioteca | LOW | Substituir renderização direta por `FlatList`/`FlashList`; adicionar paginação ou busca. |
| Splash screen travando | MEDIUM | Otimizar ou substituir animação Lottie; reduzir duração; adicionar timeout para forçar entrada no app. |

## Mapeamento de Armadilhas por Fase

Como as fases do roadmap devem abordar estas armadilhas.

| Armadilha | Fase de Prevenção | Verificação |
|-----------|-------------------|-------------|
| Campo harmônico incorreto | Fase 1 — Motor harmônico | Testes unitários passam para 30 tonais; comparação com referência musical. |
| Notação musical incorreta | Fase 2 — UI/UX e componentes visuais | Símbolos ♯/♭/♮ renderizam em Android e web; fonte customizada carregada. |
| Quebra de layout web vs. mobile | Fase 2 — UI/UX e componentes visuais | Layout testado em 375px, 768px e 1280px; nenhum `width`/`height` absoluto sem justificativa. |
| Perda de dados da biblioteca | Fase 3 — Biblioteca e persistência | Ciclo salvar/fechar/reabrir/migrar funciona; schema versionado; parse seguro. |
| Lista de progressões sem virtualização | Fase 3 — Biblioteca e persistência | Biblioteca com 50 itens rola sem travar; `keyExtractor` correto. |
| Image picker sem permissão | Fase 4 — Perfil e integrações | `app.json` com permissões; funciona em APK real. |
| Splash screen com Lottie pesada | Fase 4 — Perfil e integrações | Abertura <= 3s em dispositivo de entrada; animação embutida localmente. |
| Build EAS quebrando | Fase 5 — Build e entrega | `eas build --profile preview` gera APK instalável; app não trava na splash. |
| APK grande ou lento na web | Fase 5 — Build e entrega | APK < 50MB; web carrega splash em < 3s em 3G. |
| Links maliciosos nas progressões | Fase 3 ou 4 | Regex valida apenas YouTube/Spotify; `Linking.openURL` com URL sanitizada. |

## Fontes

- Documentação oficial do Tonal.js: https://tonaljs.github.io/tonal/
- Documentação do Expo sobre AsyncStorage: https://docs.expo.dev/versions/latest/sdk/async-storage/
- Documentação do EAS Build: https://docs.expo.dev/build/introduction/
- Documentação do Expo Image Picker: https://docs.expo.dev/versions/latest/sdk/imagepicker/
- Documentação do Lottie React Native: https://github.com/lottie-react-native/lottie-react-native
- Experiência pessoal com builds Expo que funcionam no Go mas falham no EAS por configuração nativa.
- Padrões de UX para apps musicais e educacionais: feedback imediato, notação consistente e hierarquia visual de graus harmônicos.

---
*Pesquisa de armadilhas para: Harmonic Music — React Native + Expo, teoria musical, persistência local e build híbrido.*
*Pesquisado: 2026-07-13*
