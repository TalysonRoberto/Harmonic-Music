# Pesquisa de Stack

**Domínio:** Aplicativo de teoria musical com React Native + Expo (web e Android)
**Pesquisado:** 2026-07-13
**Confiança:** HIGH (versões já validadas no projeto iniciado)

## Stack Recomendado

### Tecnologias Core

| Tecnologia | Versão | Propósito | Por Que Recomendada |
|------------|--------|-----------|---------------------|
| Expo SDK | ~52.0.46 | Framework universal para React Native (Android, iOS, web) | Escolha padrão do projeto. SDK 52 foi lançado em nov/2024 e é a base estável para React Native 0.76. Permite gerar web e APK com o mesmo código, com EAS Build para publicação. |
| React Native | 0.76.9 | Renderização nativa e web do app | Versão alvo do Expo SDK 52. Habilita a New Architecture por padrão, traz React DevTools e melhorias de Metro. |
| React | 18.3.1 | Biblioteca de UI declarativa | Versão compatível com React Native 0.76. Necessário também para `react-dom` e `react-native-web`. |
| TypeScript | ^5.3.3 | Tipagem estática | Padrão em projetos Expo modernos. Reduz erros e melhora DX sem runtime overhead. |
| Expo Router | ~4.0.20 | Roteamento file-based universal | Recomendado pelo Expo para novos apps. Fornece navegação nativa, deep links automáticos, typed routes e suporte a web via Metro. No SDK 52 usa React Navigation v7. |
| NativeWind | ^4.1.23 | Estilização com Tailwind CSS em React Native | Permite usar classes utilitárias do Tailwind de forma consistente entre web e mobile. Requer configuração com Babel e `tailwindcss`. |
| Tailwind CSS | ^3.4.17 | Engine de utilitários CSS | Base do NativeWind v4. A versão 3.x é a estável suportada pelo NativeWind 4. |
| Tonal.js | ^6.4.0 | Cálculo de teoria musical (campos harmônicos, escalas, acordes) | Biblioteca madura e específica para teoria musical. Fornece `Key.majorKey`, `Key.minorKey`, `Chord.get`, `Scale.get` etc. Essencial para o cálculo dos sete graus do campo harmônico. |

### Bibliotecas de Suporte

| Biblioteca | Versão | Propósito | Quando Usar |
|------------|--------|-----------|-------------|
| @react-native-async-storage/async-storage | 2.1.2 | Persistência local chave/valor | Sempre. Usada para salvar biblioteca de progressões, perfil do usuário e outras preferências. Alternativa oficial do Expo ao `expo-secure-store` para dados não sensíveis. |
| expo-image-picker | ~16.0.6 | Seleção de foto de perfil da galeria | Sempre que o usuário precisar escolher uma imagem local (perfil do app). |
| lottie-react-native | ~7.1.0 | Animações Lottie na splash screen | Para a animação musical de abertura. Requer arquivo JSON da animação e configuração do Metro para `.lottie` se usar esse formato. |
| react-native-reanimated | ~3.16.7 | Animações nativas de alta performance | Recomendado para animações fluidas (transições de telas, micro-interações). Também usado pelo NativeWind para algumas animações. |
| react-native-safe-area-context | 4.12.0 | Respeitar áreas seguras (notch, gestos) | Obrigatório para Expo Router e layout consistente em dispositivos modernos. |
| react-native-screens | ~4.4.0 | Otimização de navegação nativa | Dependência do Expo Router. Melhora performance usando views nativas. |
| react-native-web | ~0.19.13 | Renderização do app no navegador | Necessário para a versão web. Compatível com React Native 0.76. |
| expo-linking | ~7.0.5 | Deep links e abertura de URLs externas | Para abrir links do YouTube/Spotify salvos nas progressões. |
| expo-constants | ~17.0.8 | Acesso a configurações do app | Útil para ler `extra` do `app.json` (ex.: cores, scheme). |
| expo-status-bar | ~2.0.1 | Controle da barra de status | Para manter o dark mode consistente com o tema musical. |

### Ferramentas de Desenvolvimento

| Ferramenta | Propósito | Notas |
|------------|-----------|-------|
| pnpm | Gerenciador de pacotes | Escolha do projeto. Mais rápido e eficiente em disco que npm/yarn. |
| EAS Build / EAS CLI | Build na nuvem para APK Android e futuro iOS | Use `eas build --platform android` para gerar o APK. Necessário para builds de produção fora do Expo Go. |
| Expo CLI (`npx expo`) | Servidor de desenvolvimento, instalação de pacotes, doctor | Use `npx expo install` para garantir versões compatíveis com o SDK 52. Rode `npx expo-doctor@latest` periodicamente. |
| ESLint | Linting de código | Já configurado com `npm run lint`. Recomenda-se estender `@react-native-community/eslint-config` ou config similar. |
| Babel (`babel-preset-expo`) | Transpilação e suporte ao NativeWind | Preset obrigatório do Expo. O NativeWind adiciona seu plugin no `babel.config.js`. |
| TypeScript (`tsconfig.json` extendendo `expo/tsconfig.base`) | Tipagem e path aliases | Configure `"@/*": ["./*"]` para imports absolutos. |

## Instalação

Como o projeto já foi iniciado, o comando abaixo é apenas referência. Para reinstalar ou clonar:

```bash
# Core (já presentes no projeto)
pnpm add expo@~52.0.46 react-native@0.76.9 react@18.3.1 react-dom@18.3.1
pnpm add -D typescript@^5.3.3 @types/react@~18.3.12

# Roteamento e navegação
pnpm add expo-router@~4.0.20 expo-linking@~7.0.5 expo-constants@~17.0.8
pnpm add react-native-safe-area-context@4.12.0 react-native-screens@~4.4.0 expo-status-bar@~2.0.1

# Web
pnpm add react-native-web@~0.19.13

# Estilização
pnpm add nativewind@^4.1.23 tailwindcss@^3.4.17

# Teoria musical
pnpm add tonal@^6.4.0

# Persistência e recursos nativos
pnpm add @react-native-async-storage/async-storage@2.1.2 expo-image-picker@~16.0.6

# Animações
pnpm add lottie-react-native@~7.1.0 react-native-reanimated@~3.16.7

# Dev
pnpm add -D @babel/core@^7.25.2 eslint
```

> Sempre prefira `npx expo install <pacote>` em vez de `pnpm add` direto, para que o Expo resolva a versão compatível com o SDK 52.

## Alternativas Consideradas

| Recomendado | Alternativa | Quando Usar a Alternativa |
|-------------|-------------|---------------------------|
| Expo Router 4 | React Navigation 6/7 | Use React Navigation direto se precisar de navegação programática complexa ou já tiver um app legado. Expo Router é mais opinativo e file-based. |
| NativeWind 4 | StyleSheet / Styled Components | Use StyleSheet puro se quiser zero dependência de build e menor bundle. NativeWind compensa pela velocidade de estilização e consistência web/mobile. |
| Tonal.js | Implementação manual ou `@tonaljs/*` individual | Use módulos individuais do Tonal (`@tonaljs/key`, `@tonaljs/chord`) se o bundle size for crítico. Para um MVP, `tonal` completo é aceitável. |
| AsyncStorage | expo-sqlite/kv-store | Use `expo-sqlite/kv-store` se precisar de API síncrona ou estruturas maiores. AsyncStorage é mais simples e suficiente para biblioteca pessoal e perfil. |
| Lottie | Rive / GIF animado | Use Rive para animações vetoriais interativas e menores. Lottie é ideal para animações prontas do After Effects e ecossistema maduro. |
| EAS Build | `npx expo run:android` localmente | Use build local para testes rápidos, mas EAS Build é mais confiável para APKs de produção e CI/CD. |

## O Que NÃO Usar

| Evitar | Por Que | Usar Em Vez Disso |
|--------|---------|-------------------|
| Expo SDK 51 ou anterior | Fora do ciclo ativo do projeto e podem não suportar React Native 0.76 / New Architecture. | Manter Expo SDK 52 ou fazer upgrade planejado para SDK 53+. |
| React Native CLI puro | Perde-se a facilidade de builds universais e gestão de módulos nativos do Expo. | Expo com `expo-dev-client` se precisar de módulos nativos customizados. |
| `expo-av` para vídeo/áudio | API de vídeo depreciada no SDK 52; pode causar problemas de manutenção. | `expo-video` para vídeo; não usar player de áudio no MVP (fora de escopo). |
| `react-native-fs` para arquivos | Requer configuração nativa manual e pode conflitar com a New Architecture. | `expo-file-system` ou `expo-media-library` para necessidades futuras. |
| Tailwind CSS v4 (ainda) | NativeWind 4 é testado com Tailwind CSS v3. A v4 pode exigir ajustes não validados. | Tailwind CSS ^3.4.17 até haver suporte documentado. |
| JSC (JavaScriptCore) no Expo Go | SDK 52+ no Expo Go exige Hermes; usar JSC pode causar crashes. | Hermes (padrão). |

## Variantes de Stack por Condição

**Se for necessário suporte a iOS futuramente:**
- A stack atual já suporta iOS. Basta adicionar uma build de iOS no EAS (`eas build --platform ios`) e ajustar ícones/splash para as dimensões da Apple.
- Porque Expo SDK 52 e React Native 0.76 suportam iOS 15.1+.

**Se o bundle size se tornar crítico:**
- Substituir `import { Key, Chord, Scale } from 'tonal'` por imports de módulos individuais (`@tonaljs/key`, `@tonaljs/scale`, `@tonaljs/chord`).
- Porque `tonal` completo carrega todos os dicionários; o tree-shaking pode não remover tudo dependendo do uso.

**Se a New Architecture causar regressões em bibliotecas de terceiros:**
- Desativar `newArchEnabled` no `app.json` e usar development builds em vez de Expo Go.
- Porque algumas libs ainda podem não ser 100% compatíveis com a New Architecture, embora o ecossistema esteja maduro em 2026.

**Se for necessário sincronização em nuvem (pós-MVP):**
- Adicionar Supabase, Firebase ou backend próprio. O AsyncStorage continua como cache local.
- Porque o escopo atual é "tudo local"; qualquer nuvem é uma expansão futura.

## Compatibilidade de Versões

| Pacote A | Compatível Com | Notas |
|----------|----------------|-------|
| expo@~52.0.46 | react-native@0.76.9 | Combinação oficial do SDK 52, confirmada pelo changelog do Expo e pelo `package.json` do projeto. |
| expo@~52.0.46 | react@18.3.1 | React 18 é a versão alvo do RN 0.76. |
| expo-router@~4.0.20 | expo@~52.0.46 | Router 4 foi feito para SDK 52; usa React Navigation v7 internamente. |
| nativewind@^4.1.23 | tailwindcss@^3.4.17 | NativeWind 4 suporta Tailwind CSS v3. A compatibilidade com v4 ainda não é garantida. |
| nativewind@^4.1.23 | react-native-reanimated@~3.16.7 | Reanimated é peer dependency recomendada para animações do NativeWind. |
| lottie-react-native@~7.1.0 | react-native@0.76.9 | Versão 7.x testada com RN 0.76; suporta New Architecture. |
| @react-native-async-storage/async-storage@2.1.2 | react-native@0.76.9 | Versão listada como compatível com Expo SDK 52 na documentação de third-party libraries. |
| react-native-reanimated@~3.16.7 | react-native@0.76.9 | Reanimated 3.16 é a versão recomendada para RN 0.76 / Expo SDK 52. |
| react-native-web@~0.19.13 | react-native@0.76.9 | Versão compatível com RN 0.76 para execução web. |

## Fontes

- [Expo SDK 52 Changelog](https://expo.dev/changelog/2024/11-12-sdk-52) — verificado: versão do RN 0.76, New Architecture habilitada por padrão, React Navigation v7 no Expo Router, requisitos de iOS 15.1+ e Android minSdk 24.
- [Expo Router Manual Installation](https://docs.expo.dev/router/installation/) — verificado: dependências de instalação, configuração de entry point e Metro web.
- [Expo SDK Reference (latest)](https://docs.expo.dev/versions/latest/) — verificado: matriz de compatibilidade Expo SDK ↔ React Native e lista de third-party libraries incluindo AsyncStorage.
- [React Native Versions](https://reactnative.dev/versions) — verificado: RN 0.76 é uma versão arquivada mas estável; documentação ainda disponível.
- [React Native New Architecture Docs](https://reactnative.dev/docs/0.76/the-new-architecture/why) — verificado: New Architecture é padrão no RN 0.76; explicação de JSI, Fabric e TurboModules.
- [Tonal.js GitHub](https://github.com/tonaljs/tonal) — verificado: API para `Key`, `Scale`, `Chord`, `Note`; funcional programming; possibilidade de módulos individuais `@tonaljs/*`.
- [NativeWind Website](https://www.nativewind.dev/) — verificado: propósito de estilização Tailwind em RN; v4 é a versão atual; v5 em pré-release.
- [Lottie React Native GitHub](https://github.com/lottie-react-native/lottie-react-native) — verificado: instalação, suporte a web com `@lottiefiles/dotlottie-react`, configuração do Metro para `.lottie`.
- `package.json` do projeto Harmonic Music — verificado: versões exatas já instaladas e em uso.

---
*Pesquisa de stack para: Harmonic Music — app de teoria musical com React Native + Expo*
*Pesquisado: 2026-07-13*
