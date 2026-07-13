# Pesquisa de Arquitetura

**Domínio:** Aplicativo de teoria musical (React Native + Expo)
**Pesquisado:** 2026-07-13
**Confiança:** HIGH

## Arquitetura Padrão

### Visão Geral do Sistema

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Camada de Apresentação                       │
│  (Telas, componentes visuais, animações, formulários)                │
├─────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │   app/home   │  │ app/library  │  │ app/profile  │              │
│  │   (Home)     │  │  (Biblioteca)│  │   (Perfil)   │              │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘              │
│         │                 │                 │                       │
│  ┌──────▼─────────────────▼─────────────────▼───────┐              │
│  │            Componentes Reutilizáveis             │              │
│  │   NoteSelector · AccidentalSelector · ModeToggle │              │
│  │   HarmonicFieldDisplay · ProgressionCard        │              │
│  └─────────────────────┬────────────────────────────┘              │
├────────────────────────┼──────────────────────────────────────────┤
│                     Camada de Lógica / Hooks                       │
│       (Abstração entre UI, domínio musical e persistência)         │
├─────────────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐    │
│  │  useHarmonic    │  │ useProgressions │  │   useProfile    │    │
│  │     Field       │  │                 │  │                 │    │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘    │
│           │                    │                    │             │
├───────────┼────────────────────┼────────────────────┼─────────────┤
│           │        Camada de Domínio / Serviços                     │
├───────────┼────────────────────┼────────────────────┼─────────────┤
│  ┌────────▼────────┐  ┌────────▼────────┐  ┌────────▼────────┐    │
│  │  musicService   │  │progressionService│  │  profileService │    │
│  │  (Tonal.js)     │  │  (regras de CRUD)│  │ (perfil local)  │    │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘    │
├─────────────────────────────────────────────────────────────────────┤
│                     Camada de Persistência Local                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                    AsyncStorage                              │   │
│  │   (chaves: @harmonic:progressions, @harmonic:profile)        │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

### Responsabilidades dos Componentes

| Componente | Responsabilidade | Implementação Típica |
|------------|------------------|----------------------|
| `app/` (Expo Router) | Definir rotas/telas, layout de navegação inferior e splash screen. | Arquivos `index.tsx`, `_layout.tsx`, `library.tsx`, `profile.tsx`. |
| Componentes visuais | Renderizar seletores, cards, listas e animações; não armazenam estado de domínio. | Funções React puras com props; estilização via NativeWind. |
| Custom Hooks (`hooks/`) | Encapsular lógica de UI, efeitos colaterais e integração com serviços. | `useHarmonicField`, `useProgressions`, `useProfile`. |
| Serviços (`services/` | Isolar regras de domínio musical, persistência e transformações. | `musicService.ts`, `progressionService.ts`, `profileService.ts`. |
| Persistência (`storage/`) | Abstrair leitura/escrita no AsyncStorage e serialização. | `asyncStorage.ts` com funções genéricas `get`, `set`, `remove`. |
| Assets | Conter ícones, imagens, fontes e animações Lottie da splash screen. | Pasta `assets/` com subpastas por tipo. |

## Estrutura de Projeto Recomendada

```
Harmonic Music/
├── app/                          # Expo Router — rotas e layouts
│   ├── _layout.tsx               # Layout raiz com tema + navegação inferior
│   ├── index.tsx                 # Tela Home (campo harmônico)
│   ├── library.tsx               # Tela Biblioteca de progressões
│   └── profile.tsx               # Tela Perfil do usuário
├── components/                   # Componentes reutilizáveis da UI
│   ├── common/                   # Botões, inputs, headers genéricos
│   ├── home/
│   │   ├── NoteSelector.tsx
│   │   ├── AccidentalSelector.tsx
│   │   ├── ModeToggle.tsx
│   │   └── HarmonicFieldDisplay.tsx
│   ├── library/
│   │   ├── ProgressionCard.tsx
│   │   └── ProgressionList.tsx
│   └── profile/
│       ├── ProfileForm.tsx
│       └── AvatarPicker.tsx
├── hooks/                        # Hooks customizados
│   ├── useHarmonicField.ts
│   ├── useProgressions.ts
│   └── useProfile.ts
├── lib/                          # Lógica pura e utilitários
│   ├── services/
│   │   ├── musicService.ts       # Cálculos com Tonal.js
│   │   ├── progressionService.ts # Regras de CRUD da biblioteca
│   │   └── profileService.ts     # Regras de perfil
│   ├── storage/
│   │   └── asyncStorage.ts       # Wrapper tipado do AsyncStorage
│   ├── constants.ts              # Notas, acidentes, modos, chaves de storage
│   └── types.ts                  # Tipos TypeScript compartilhados
├── assets/                       # Recursos estáticos
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   └── animations/               # Splash screen Lottie
├── constants/                    # (opcional) Configurações de tema
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

### Justificativa da Estrutura

- **`app/`:** O Expo Router exige que as rotas fiquem em `app/`. Separar `_layout.tsx` das telas mantém a navegação desacoplada da lógica de cada fluxo.
- **`components/`:** Agrupar por feature (`home/`, `library/`, `profile/`) facilita a localização e o crescimento modular. A pasta `common/` evita duplicação de elementos genéricos.
- **`hooks/`:** Centraliza a lógica de estado/effects que ligam UI a serviços. Cada hook corresponde a uma feature ativa do MVP.
- **`lib/services/`:** Separa regras de negócio (campo harmônico, CRUD, perfil) da UI. Tonal.js fica encapsulado aqui para trocar de biblioteca sem impactar telas.
- **`lib/storage/`:** Isola AsyncStorage em um wrapper tipado, permitindo migrar para SQLite/Backend futuramente com mudança mínima.
- **`lib/types.ts`:** Tipos compartilhados evitam dependência circular entre componentes, hooks e serviços.
- **`assets/`:** Recursos estáticos separados do código permitem otimização pelo Expo e EAS Build.

## Padrões Arquiteturais

### Padrão 1: Hooks de Feature

**O que é:** Cada feature principal expõe um hook que consome serviços e devolve estado/ações prontos para a UI.
**Quando usar:** No MVP com poucas telas e sem gerenciamento global complexo.
**Trade-offs:** Pro: simples, testável, evita prop drilling. Contra: em apps grandes pode levar a hooks gigantes; nesse caso, migrar para Context/Zustand.

**Exemplo:**
```typescript
// hooks/useHarmonicField.ts
export function useHarmonicField() {
  const [root, setRoot] = useState<Note>('C');
  const [accidental, setAccidental] = useState<Accidental>('natural');
  const [mode, setMode] = useState<Mode>('major');

  const field = useMemo(
    () => musicService.getHarmonicField(root, accidental, mode),
    [root, accidental, mode]
  );

  return { root, setRoot, accidental, setAccidental, mode, setMode, field };
}
```

### Padrão 2: Separação de Concerns (UI × Domínio × Persistência)

**O que é:** Componentes só renderizam; serviços contêm regras; storage apenas persiste.
**Quando usar:** Sempre. Especialmente importante porque a lógica musical (Tonal.js) não deve vazar para a UI.
**Trade-offs:** Pro: testes unitários fáceis, manutenção clara. Contra: mais arquivos no início; compensa mesmo em MVP.

**Exemplo:**
```typescript
// lib/services/musicService.ts
import { Key, Chord } from 'tonal';

export const musicService = {
  getHarmonicField(root: Note, accidental: Accidental, mode: Mode) {
    const keyName = buildKeyName(root, accidental, mode);
    return Key.chords(keyName);
  },
};
```

### Padrão 3: Wrapper de Persistência

**O que é:** Abstrair `AsyncStorage` em funções tipadas com chaves centralizadas.
**Quando usar:** Quando há planos de mudar o backend/storage no futuro.
**Trade-offs:** Pro: troca de storage trivial, validação de tipos. Contra: leve overhead de código.

**Exemplo:**
```typescript
// lib/storage/asyncStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
  async get<T>(key: string): Promise<T | null> {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  },
  async set<T>(key: string, value: T) {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },
};
```

## Fluxo de Dados

### Fluxo de Requisição

```
[Ação do Usuário — seleciona nota/modo]
                ↓
    [Componente de seleção]
                ↓
    [Hook de feature — useHarmonicField]
                ↓
    [musicService — cálculo com Tonal.js]
                ↓
    [Re-renderização do HarmonicFieldDisplay]
```

### Gerenciamento de Estado

```
[Estado local nos hooks]
        ↓ (subscribe/props)
[Componentes] ←→ [Ações do usuário] → [Serviços] → [AsyncStorage]
```

### Fluxos de Dados Principais

1. **Cálculo do campo harmônico:** Seleção na Home → `useHarmonicField` → `musicService.getHarmonicField` (Tonal.js) → exibição em `HarmonicFieldDisplay`.
2. **Salvar progressão:** Formulário na Home → `useProgressions.save` → `progressionService` valida e gera ID → `storage.set` na chave `@harmonic:progressions`.
3. **Listar/excluir progressões:** Tela Biblioteca → `useProgressions` → `progressionService` lê/gerencia lista → renderização em `ProgressionList`.
4. **Perfil do usuário:** Tela Perfil → `useProfile` → `profileService` → `storage.set` na chave `@harmonic:profile`.

## Considerações de Escala

| Escala | Ajustes de Arquitetura |
|--------|------------------------|
| 0-1k usuários (MVP) | Monolito local com hooks e AsyncStorage é suficiente. Foco em clareza e velocidade de entrega. |
| 1k-100k usuários | Avaliar persistência mais robusta (SQLite/WatermelonDB). Adicionar sincronização opcional com backend. |
| 100k+ usuários | Separar backend para sincronização, compartilhamento e backup. Migrar estado global para Zustand/Redux Toolkit. |

### Prioridades de Escala

1. **Primeiro gargalo:** Persistência em AsyncStorage com muitas progressões salvas pode causar leituras lentas. Mitigar paginando a lista na Biblioteca e mantendo cache em memória no hook.
2. **Segundo gargalo:** Cálculos musicais repetidos. Mitigar memoizando resultados no hook com `useMemo`.

## Anti-Padrões

### Anti-Padrão 1: Lógica Musical Diretamente nos Componentes

**O que as pessoas fazem:** Importam `Tonal.js` diretamente em componentes de UI e montam strings de acorde lá.
**Por que está errado:** Dificulta testes, troca de biblioteca e reutilização. A UI fica acoplada a detalhes de teoria musical.
**Faça isto em vez disso:** Encapsule toda a lógica Tonal.js em `lib/services/musicService.ts` e exponha tipos simples para os componentes.

### Anti-Padrão 2: Chaves de Storage Espalhadas

**O que as pessoas fazem:** Usam strings mágicas como `'@MyApp:progressions'` em vários arquivos.
**Por que está errado:** Risco de typo, difícil renomear e sem controle centralizado.
**Faça isto em vez disso:** Centralize chaves em `lib/constants.ts` e acesse apenas via `lib/storage/asyncStorage.ts`.

### Anti-Padrão 3: Estado Global Prematuro

**O que as pessoas fazem:** Instalam Redux/Zustand no MVP com três telas.
**Por que está errado:** Adiciona complexidade desnecessária quando hooks locais já resolvem o compartilhamento entre poucos componentes.
**Faça isto em vez disso:** Use hooks de feature. Se o compartilhamento entre telas crescer, adote Context API e só depois uma store global.

### Anti-Padrão 4: Ignorar Responsividade Web

**O que as pessoas fazem:** Escrevem layouts pensando apenas em telas estreitas de celular.
**Por que está errado:** O app também será executado como site responsivo; a experiência web ficaria ruim.
**Faça isto em vez disso:** Use NativeWind com breakpoints (`md:`, `lg:`) e teste em ambas as plataformas desde o início.

## Pontos de Integração

### Serviços Externos

| Serviço | Padrão de Integração | Notas |
|---------|----------------------|-------|
| Tonal.js | Importação direta em `musicService.ts` | Biblioteca madura; manter isolada para facilitar troca futura. |
| AsyncStorage | Via wrapper em `lib/storage/asyncStorage.ts` | Não armazenar dados sensíveis; limite de ~6 MB em alguns ambientes web. |
| Expo Router | Convenção de arquivos em `app/` | Usar `_layout.tsx` para navegação inferior e tema global. |
| EAS Build | Configuração em `eas.json` | Gerar APK Android e build web a partir do mesmo código. |

### Limites Internos

| Limite | Comunicação | Notas |
|--------|-------------|-------|
| `app/` ↔ `hooks/` | Importação direta de hooks | Hooks orquestram serviços para as telas. |
| `hooks/` ↔ `services/` | Importação direta | Serviços são puros e não dependem de React. |
| `services/` ↔ `storage/` | Importação direta do wrapper | Facilita troca de mecanismo de persistência. |
| `components/` ↔ `hooks/` | Hooks chamados nas telas; props passadas para componentes | Evitar chamadas de hook dentro de componentes profundos quando possível. |

## Fontes

- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [React Native AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [Tonal.js Documentation](https://tonaljs.github.io/tonal/)
- [NativeWind Documentation](https://www.nativewind.dev/)

---
*Pesquisa de arquitetura para: Harmonic Music — Campo Harmônico Musical*
*Pesquisado: 2026-07-13*
