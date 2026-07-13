# Harmonic Music

## O Que É

Aplicativo de teoria musical que exibe o campo harmônico de uma nota de forma dinâmica e visual. O usuário seleciona a nota, o acidente (sustenido ou bemol) e o modo (maior ou menor), e o campo harmônico é recalculado e exibido em tempo real. As progressões podem ser salvas em uma biblioteca pessoal. Disponível no navegador web e como APK Android.

## Valor Central

Qualquer pessoa que seleciona uma nota, acidente e modo vê instantaneamente os sete acordes do campo harmônico de forma clara e elegante.

## Requisitos

### Validados

(Nenhum ainda — lançar para validar)

### Ativos

- [ ] O usuário pode selecionar a nota raiz (C, D, E, F, G, A, B) por meio de um seletor visual.
- [ ] O usuário pode escolher o acidente: natural, sustenido (♯) ou bemol (♭).
- [ ] O usuário pode alternar entre os modos maior e menor.
- [ ] O campo harmônico é recalculado e exibido em tempo real à medida que as seleções mudam.
- [ ] O usuário pode salvar uma progressão com nome da música e link opcional do YouTube/Spotify.
- [ ] O usuário pode visualizar, carregar e excluir progressões salvas em uma biblioteca pessoal.
- [ ] O usuário pode definir um nome e uma foto de perfil.
- [ ] Uma animação de splash screen com tema musical é exibida ao abrir o app.
- [ ] A navegação inferior permite alternar entre Home, Biblioteca e Perfil.
- [ ] O app funciona como site responsivo e pode ser gerado como APK Android.

### Fora do Escopo

- Backend ou sincronização na nuvem — tudo é salvo localmente no MVP.
- Login/autenticação — não há necessidade de contas de usuário.
- Compartilhamento de campos harmônicos — fora do MVP.
- Player de áudio das notas — não é necessário para o objetivo principal.
- Versão iOS — pode ser adicionada futuramente com Expo.

## Contexto

Projeto iniciado a partir de um cofre Obsidian com protocolo de contexto. O objetivo é entregar um MVP funcional e visualmente sofisticado, priorizando economia de tokens e clareza. A stack escolhida é React Native + Expo para cobrir web e Android com um único código, NativeWind para estilização consistente, Tonal.js para a lógica musical, e AsyncStorage para persistência local. O design segue dark mode por padrão com detalhes em dourado/roxo e glassmorphism sutil.

## Restrições

- **Stack tecnológica**: React Native + Expo (TypeScript), Expo Router, NativeWind, Tonal.js, AsyncStorage, EAS Build — escolhida para gerar web e APK com o mesmo código.
- **Sem backend**: Todos os dados ficam no dispositivo/navegador no MVP.
- **Plataformas**: Navegador web e APK Android; iOS não é alvo inicial.
- **Gerenciador de pacotes**: pnpm — mais rápido e eficiente.

## Decisões Chave

| Decisão | Justificativa | Resultado |
|---------|---------------|-----------|
| React Native + Expo para web e Android | Mesmo código para ambas as plataformas, reduzindo manutenção. | — Pendente |
| NativeWind (Tailwind) para estilização | Consistência visual entre web e mobile. | — Pendente |
| Tonal.js para teoria musical | Biblioteca madura e específica para campos harmônicos, escalas e acordes. | — Pendente |
| AsyncStorage para persistência | MVP sem backend; suficiente para biblioteca e perfil locais. | — Pendente |
| Dark mode com detalhes dourados/roxo | Visual sofisticado alinhado ao tema musical. | — Pendente |

## Evolução

Este documento evolui em transições de fase e marcos.

**Após cada transição de fase**:
1. Requisitos invalidados? → Mover para Fora do Escopo com motivo.
2. Requisitos validados? → Mover para Validados com referência de fase.
3. Novos requisitos emergiram? → Adicionar em Ativos.
4. Decisões a registrar? → Adicionar em Decisões Chave.
5. "O Que É" ainda está preciso? → Atualizar se divergiu.

**Após cada marco**:
1. Revisão completa de todas as seções.
2. Verificação do Valor Central — ainda é a prioridade certa?
3. Auditoria de Fora do Escopo — os motivos ainda são válidos?
4. Atualizar Contexto com estado atual.

---
*Última atualização: 2026-07-13 após inicialização do projeto*
