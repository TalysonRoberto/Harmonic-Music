# Research Summary: Harmonic Music

**Domain:** Aplicativo de teoria musical / campo harmônico com React Native + Expo
**Researched:** 2026-07-13
**Overall confidence:** HIGH

## Executive Summary

O Harmonic Music é um app local-first de teoria musical cujo valor central é mostrar, de forma instantânea e visual, os sete graus do campo harmônico a partir da escolha de nota raiz, acidente e modo. A stack escolhida — Expo SDK 52, React Native 0.76, Expo Router 4, NativeWind 4, Tonal.js e AsyncStorage — é a combinação padrão para gerar web e Android a partir de um único código, com EAS Build cuidando do APK.

A pesquisa de funcionalidades indica que o MVP precisa concentrar-se em quatro pilares: (1) seleção e cálculo musical, (2) persistência e biblioteca pessoal, (3) perfil simples e (4) navegação/polimento visual. Tudo que exija backend, autenticação, player de áudio ou iOS deve ser adiado. A arquitetura recomendada separa UI, hooks de feature, serviços de domínio e persistência, evitando estado global prematuro.

As principais armadilhas são: cálculo harmônico incorreto para acidentes, quebra de layout web vs. mobile, perda de dados locais e falhas no build EAS por configuração nativa ou asset faltando. Todas são preveníveis com testes musicais de referência, responsividade desde o início, versionamento de schema e builds de preview regulares.

## Key Findings

**Stack:** Expo SDK 52 + React Native 0.76 + Expo Router 4 + NativeWind 4 + Tonal.js + AsyncStorage + Lottie + EAS Build.
**Architecture:** Separação em `app/`, `components/`, `hooks/` e `lib/services/` + `lib/storage/`, com hooks de feature orquestrando serviços e persistência.
**Critical pitfall:** Campo harmônico incorreto para notas com acidentes, causado por concatenação manual de strings em vez do uso correto das APIs `Key.majorKey()` / `Key.minorKey()` do Tonal.js.

## Implications for Roadmap

Baseado na pesquisa, a estrutura de fases sugerida é:

1. **Fase 1 — Motor harmônico e estrutura base**
   - Addresses: seleção de nota/acidente/modo, cálculo dos 7 graus, exibição em tempo real.
   - Avoids: campo harmônico incorreto (Pitfall 1).

2. **Fase 2 — UI/UX e componentes visuais**
   - Addresses: seletor visual, cards de acordes, dark mode, glassmorphism, splash screen Lottie, responsividade web.
   - Avoids: quebra de layout web vs. mobile (Pitfall 2), notação musical incorreta (Pitfall 5).

3. **Fase 3 — Biblioteca e persistência**
   - Addresses: salvar progressão, listar, carregar, excluir; validação de links.
   - Avoids: perda de dados (Pitfall 3), lista sem virtualização, links maliciosos.

4. **Fase 4 — Perfil e integrações nativas**
   - Addresses: nome e foto de perfil (Expo Image Picker), animações finais.
   - Avoids: splash screen pesada, permissões de imagem não declaradas.

5. **Fase 5 — Build e entrega**
   - Addresses: EAS Build configurado, APK Android gerado, site responsivo validado.
   - Avoids: build EAS quebrando (Pitfall 4), APK grande/lento.

**Phase ordering rationale:**
- O motor harmônico precisa estar correto antes de qualquer polimento visual (dependência lógica).
- A UI/UX deve ser validada em web e mobile antes de investir em persistência complexa.
- Persistência depende de ter algo para salvar (campo harmônico) e uma UI para exibir.
- Integrações nativas (image picker, splash) vêm depois que os fluxos principais estão estáveis.
- Build e entrega são sempre a fase final para capturar problemas nativos e de assets.

**Research flags for phases:**
- Fase 1: Testes musicais de referência são essenciais.
- Fase 2: Validar renderização de símbolos musicais em Android de baixa gama e desktop web.
- Fase 5: `eas build --profile preview` deve ser executado o mais cedo possível.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Versões já instaladas e compatíveis; documentação oficial do Expo e React Native valida as combinações. |
| Features | HIGH | Requisitos bem delimitados no PRD; concorrentes confirmam expectativas do domínio. |
| Architecture | HIGH | Padrões consagrados para apps Expo de pequeno/médio porte; sem backend reduz complexidade. |
| Pitfalls | MEDIUM-HIGH | Riscos conhecidos e preveníveis; dependem de execução disciplinada de testes e builds. |

## Gaps to Address

- Validação do motor harmônico contra tabela musical de referência para todas as tonais comuns.
- Definição de design tokens (cores, tipografia, espaçamento) antes da Fase 2.
- Escolha ou criação de um arquivo Lottie otimizado para a splash screen.
- Estratégia de teste em dispositivo físico Android para validação final do APK.
- Decisão sobre exportação/importação de biblioteca no v1.x (fora do escopo do MVP, mas estrutura deve permitir).

---
*Research summary for: Harmonic Music*
*Researched: 2026-07-13*
