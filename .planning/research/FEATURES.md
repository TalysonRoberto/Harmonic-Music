# Pesquisa de Funcionalidades

**Domínio:** Aplicativo de teoria musical / campo harmônico
**Pesquisado:** 2026-07-13
**Confiança:** HIGH

## Panorama de Funcionalidades

### Requisitos Básicos (Usuários Esperam Estes)

Funcionalidades que os usuários presumem existir. Faltar estas = produto parece incompleto.

| Funcionalidade | Por Que É Esperada | Complexidade | Notas |
|----------------|--------------------|--------------|-------|
| Seleção de nota raiz (C, D, E, F, G, A, B) | Base de qualquer cálculo de campo harmônico | LOW | Seletor visual simples |
| Seleção de acidente (natural, ♯, ♭) | Define a tonalidade exata | LOW | Três estados: natural, sustenido, bemol |
| Alternância entre modo maior e menor | Gera os dois campos harmônicos principais | LOW | Toggle ou abas |
| Exibição dos 7 acordes do campo | Entrega o valor central do app | LOW | Usar Tonal.js para cálculo |
| Atualização em tempo real | Feedback imediato ao alterar seleções | LOW | Recalcular estado no evento de mudança |
| Persistência local da biblioteca | Salvar progressões entre sessões | MEDIUM | AsyncStorage no dispositivo / localStorage na web |
| CRUD de progressões salvas | Gerenciar a biblioteca pessoal | MEDIUM | Listar, carregar, renomear, excluir |
| Perfil básico (nome + foto) | Personalização mínima do app | LOW | Persistir localmente |
| Splash screen temática | Primeira impressão visual | LOW | Animação leve com tema musical |
| Navegação inferior (Home, Biblioteca, Perfil) | Padrão mobile esperado | LOW | Expo Router com tabs |
| Responsividade web | Funcionar bem no navegador | MEDIUM | NativeWind + breakpoints |
| Geração de APK Android | Entrega prometida do projeto | MEDIUM | EAS Build configurado |

### Diferenciais (Vantagem Competitiva)

Funcionalidades que destacam o produto. Não obrigatórias, mas valiosas.

| Funcionalidade | Proposta de Valor | Complexidade | Notas |
|----------------|-------------------|--------------|-------|
| Link opcional do YouTube/Spotify na progressão | Liga a teoria à referência musical real | LOW | Campo de texto + abrir URL externa |
| Visualização elegante (dark mode, dourado/roxo, glassmorphism) | Diferenciação estética imediata | MEDIUM | Design system consistente com NativeWind |
| Cálculo automático do modo relativo | Mostra relação maior/menor sem esforço | LOW | Exibir informação derivada do campo atual |
| Sugestão de progressões comuns (I–V–vi–IV etc.) | Ajuda iniciantes a aplicar a teoria | MEDIUM | Catálogo fixo mapeado por grau |
| Favoritar progressões | Acesso rápido às mais usadas | LOW | Flag booleana no item da biblioteca |
| Exportar/importar biblioteca | Backup e portabilidade dos dados | MEDIUM | JSON file share / download |
| Modo prática com metrônomo simples | Ajuda no estudo dos acordes | MEDIUM | Web Audio API ou expo-av |
| Teclado virtual destacando notas do campo | Reforço visual da teoria | MEDIUM | Componente SVG ou canvas |

### Anti-Funcionalidades (Comumente Pedidas, Frequentemente Problemáticas)

Funcionalidades que parecem boas mas criam problemas.

| Funcionalidade | Por Que É Pedida | Por Que É Problemática | Alternativa |
|----------------|------------------|------------------------|-------------|
| Sincronização em nuvem no MVP | Usuários querem acessar de vários dispositivos | Exige backend, autenticação, custos e LGPD | Persistência local + exportar/importar JSON no v1.x |
| Login obrigatório | Permite salvar dados do usuário | Aumenta atrito e foge do valor central do app | Perfil local opcional; conta só no v2+ |
| Player de áudio das notas/acordes | Tornaria o app mais "completo" | Web + mobile + licenças de samples aumentam escopo | Adiar para v2+; link para Spotify/YouTube cobre a referência |
| Compartilhamento social de campos harmônicos | Viralização parece atrativa | Gera necessidade de backend, links públicos e moderação | Compartilhar JSON/texto localmente no v1.x |
| Versão iOS no lançamento | Amplia o mercado | Requer conta Apple, TestFlight e ajustes específicos | Focar em web + Android; iOS como v2+ |
| Editor de partituras | Parece útil para músicos | Complexo, existem apps especializados superiores | Manter foco em campo harmônico e progressões |
| Reconhecimento de áudio por microfone | "Descobrir" o campo de uma música | Requer modelo/FFT, permissões e precisão instável | Adiar para v2+ ou não fazer |

## Dependências de Funcionalidades

```
[Campo harmônico em tempo real]
    └──requer──> [Seletor de nota raiz]
    └──requer──> [Seletor de acidente]
    └──requer──> [Seletor de modo maior/menor]

[Salvar progressão]
    └──requer──> [Campo harmônico em tempo real]
    └──requer──> [Persistência local]

[Biblioteca pessoal]
    └──requer──> [Salvar progressão]

[Perfil com nome/foto]
    └──requer──> [Persistência local]

[Sugestão de progressões]
    └──requer──> [Campo harmônico em tempo real]
         └──melhora──> [Biblioteca pessoal]

[Exportar/importar biblioteca]
    └──requer──> [Biblioteca pessoal]

[Navegação inferior]
    └──requer──> [Telas Home, Biblioteca e Perfil]

[Sincronização em nuvem]
    └──conflita──> [Sem backend / sem login] (MVP)
```

### Notas de Dependência

- **[Campo harmônico em tempo real] requer [Seletores]:** sem nota, acidente e modo não há cálculo possível.
- **[Salvar progressão] requer [Campo harmônico em tempo real] e [Persistência local]:** é preciso ter o campo calculado e onde guardar.
- **[Biblioteca pessoal] requer [Salvar progressão]:** não há biblioteca sem ação de salvar.
- **[Sugestão de progressões] requer [Campo harmônico em tempo real]:** as sugestões são geradas a partir dos graus do campo atual.
- **[Exportar/importar biblioteca] requer [Biblioteca pessoal]:** só faz sentido após existirem progressões salvas.
- **[Sincronização em nuvem] conflita com [Sem backend / sem login] no MVP:** quebra a restrição fundamental de não ter backend nem autenticação.

## Definição de MVP

### Lançar Com (v1)

Produto mínimo viável — o que é necessário para validar o conceito.

- [ ] Seleção de nota raiz, acidente e modo — sem isso não há produto.
- [ ] Cálculo e exibição dos 7 acordes do campo harmônico em tempo real — entrega o valor central.
- [ ] Salvar progressão com nome da música e link opcional do YouTube/Spotify — primeiro ganho de retenção.
- [ ] Visualizar, carregar e excluir progressões salvas na biblioteca pessoal — fecha o ciclo de uso.
- [ ] Perfil simples com nome e foto — personalização mínima.
- [ ] Splash screen temática e navegação inferior — polimento de primeira impressão.
- [ ] Site responsivo e APK Android — cobertura de plataformas prometida.

### Adicionar Após Validação (v1.x)

Funcionalidades a adicionar depois que o core estiver funcionando.

- [ ] Favoritar progressões — gatilho: usuários com biblioteca grande.
- [ ] Exibir modo relativo automaticamente — gatilho: feedback de estudantes de teoria.
- [ ] Sugestão de progressões comuns por campo — gatilho: usuários iniciantes pedindo exemplos.
- [ ] Exportar e importar biblioteca em JSON — gatilho: necessidade de backup/transferência.
- [ ] Teclado virtual destacando notas do campo — gatilho: engajamento com visualização.

### Consideração Futura (v2+)

Funcionalidades a adiar até que o product-market fit seja estabelecido.

- [ ] Sincronização em nuvem e contas de usuário — adiar: exige backend e LGPD.
- [ ] Compartilhamento público de progressões — adiar: exige backend e moderação.
- [ ] Player de áudio dos acordes — adiar: complexidade multiplataforma e licenciamento.
- [ ] Versão iOS — adiar: requer conta Apple e validação na App Store.
- [ ] Reconhecimento de áudio por microfone — adiar: alta complexidade e baixa precisão inicial.

## Matriz de Priorização de Funcionalidades

| Funcionalidade | Valor para o Usuário | Custo de Implementação | Prioridade |
|----------------|----------------------|------------------------|------------|
| Seleção de nota/acidente/modo | HIGH | LOW | P1 |
| Exibição do campo harmônico | HIGH | LOW | P1 |
| Atualização em tempo real | HIGH | LOW | P1 |
| Salvar progressão | HIGH | MEDIUM | P1 |
| Biblioteca pessoal (CRUD) | HIGH | MEDIUM | P1 |
| Navegação inferior | HIGH | LOW | P1 |
| Splash screen | MEDIUM | LOW | P1 |
| Perfil básico | MEDIUM | LOW | P1 |
| Site responsivo + APK | HIGH | MEDIUM | P1 |
| Link YouTube/Spotify | MEDIUM | LOW | P2 |
| Modo relativo automático | MEDIUM | LOW | P2 |
| Favoritos | MEDIUM | LOW | P2 |
| Sugestão de progressões | HIGH | MEDIUM | P2 |
| Exportar/importar biblioteca | MEDIUM | MEDIUM | P2 |
| Teclado virtual | MEDIUM | MEDIUM | P2 |
| Sincronização em nuvem | HIGH | HIGH | P3 |
| Compartilhamento social | LOW | HIGH | P3 |
| Player de áudio | MEDIUM | HIGH | P3 |
| Versão iOS | MEDIUM | HIGH | P3 |
| Reconhecimento de áudio | LOW | HIGH | P3 |

**Chave de prioridade:**
- P1: Obrigatório para lançamento
- P2: Deve ter, adicionar quando possível
- P3: Seria bom ter, consideração futura

## Análise de Funcionalidades dos Concorrentes

| Funcionalidade | Chordify | Hooktheory | Autochords | Circle of Fifths (genérico) | Nossa Abordagem |
|----------------|----------|------------|------------|-----------------------------|-----------------|
| Campo harmônico visual | Limitado | Indireto (via análise) | Sim, por geração | Sim, círculo tradicional | Cards elegantes com dark mode e glassmorphism |
| Cálculo em tempo real | Não | Não | Sim | Sim | Sim, recalcula a cada seleção |
| Salvar progressões | Sim (biblioteca paga) | Sim (nuvem) | Não | Geralmente não | Sim, local e gratuita no MVP |
| Link para YouTube/Spotify | Sim (YouTube) | Não | Não | Não | Sim, campo opcional por progressão |
| Modo maior/menor | Sim | Sim | Sim | Sim | Toggle direto |
| Sugestão de progressões | Não | Sim (Hookpad) | Sim | Não | Catálogo fixo por grau no v1.x |
| Perfil/Conta | Sim | Sim | Não | Não | Perfil local simples, sem login |
| Offline / local-first | Parcial | Não | Sim | Sim | Totalmente local no MVP |
| Exportar dados | Limitado | Limitado | Não | Não | Exportar/importar JSON no v1.x |
| Plataformas | Web/mobile | Web | Web | Mobile apps | Web + APK Android (iOS futuro) |

## Fontes

- [Harmonic Music — PROJECT.md](../../PROJECT.md): requisitos, valor central, restrições e decisões do projeto.
- Concorrentes analisados: Chordify, Hooktheory/Hookpad, Autochords e aplicativos de Circle of Fifths.
- Padrões do setor: apps de teoria musical usam círculo das quintas, modos maior/menor e bibliotecas de acordes como funcionalidades centrais.
- Restrições técnicas do projeto: React Native + Expo, Tonal.js, AsyncStorage, sem backend no MVP.

---
*Pesquisa de funcionalidades para: aplicativo de campo harmônico*
*Pesquisado: 2026-07-13*
