# Revisão e Comparativo de Cases

Referência analisada: https://eltoncarvalho.com.br/ (cases **Clickmax: Design System e Dark Mode** e **Ticto: UI da plataforma**)  
Comparado com: [Portfólio](index.html) e case [Dieta Saudável Sempre à Disposição](case-dieta-saudavel/index.html)

---

## 1. Como os cases da referência são construídos

- **Impacto logo no topo (*Results-first*):** Antes de detalhar o processo, o case entrega o resultado de negócio (ex.: `-60% TTV`, redução de risco na cobrança, menor custo de manutenção) com nota honesta sobre a origem da métrica.
- **Prova visual interativa:** Uso de sliders **Antes / Depois**, alternância **Claro / Escuro**, abas de telas, vídeos curtos comparativos e ampliação de imagem em vez de apenas texto e prints estáticos.
- **Decisões com trade-off explícito:** Cada decisão relevante apresenta também o **custo/trade-off** (mais estados para manter no design system, arquivos mantidos fora de escopo, etc.).
- **Texto curto e direto, sem tom acadêmico:** Escrita em primeira pessoa, focada no que estava quebrado, por que acontecia e como foi resolvido, sem "receita de bolo" de Design Thinking.
- **Ancoragem em evidência real:** Tickets de suporte, inventário de 295 arquivos no código e auditoria tela a tela no lugar de artefatos genéricos.
- **Navegação contínua:** Rodapé com `Próximo case (0X / 05)` e sumário lateral fixo em desktop largo (como no case da Ticto).

---

## 2. Comparação direta

| Aspecto | Elton Carvalho | Seu portfólio hoje |
| :--- | :--- | :--- |
| **Foco do case** | Produto real em produção, focado em impacto e execução | Case autoral *end-to-end* em andamento (Fase 01: Strategy) |
| **Abertura** | Hero enxuto + bloco de resultados logo abaixo | Hero + metadados + Visão Geral (ainda sem resultados por estar na Fase 01) |
| **Provas visuais** | Mockups animados, sliders Antes/Depois, vídeos e galerias | Cards, callouts e abas textuais (sem telas ainda, pois não chegou na UI) |
| **Tom de escrita** | Pragmático, curto, em primeira pessoa, focado em decisão | Mais estruturado e analítico (formato de briefing e pesquisa) |
| **Navegação** | TOC sticky no desktop largo (Ticto) + card `Próximo case` | TOC sticky no desktop + barra horizontal no mobile + links para Home |
| **Cards na Home** | Destaque em largura total + grid de 3 colunas com capas visuais fortes | Grid 2x2 simétrico com mockups em CSS feitos com tokens M3 |

---

## 3. Pontos fortes atuais

- **Identidade visual consistente:** Sistema em Material Design 3 com tokens reais (`colors.css`, `tokens.css`, `typography.css`).
- **Transparência de estágio:** Deixar claro que o case está na **Fase 01: Strategy** (sem inventar métricas) segue o mesmo princípio de honestidade ao atribuir fontes.
- **Organização para leitura:** Sumário lateral fixo no desktop, barra de âncoras no mobile e abas da Desk Research deixam o conteúdo escaneável.
- **Base estratégica sólida:** Fontes verificáveis (SciELO, IBGE/iFood, ANVISA RDC 216/2004, Sebrae).

---

## 4. Oportunidades de evolução para as próximas fases

1. **Resumo executivo no topo quando avançar:** Assim que houver hipóteses validadas e protótipo, incluir um bloco curto logo abaixo do hero com o **recorte escolhido**, a **decisão principal** e o **que mudou após os testes**.
2. **Documentar decisões e *trade-offs*:** Nas Fases 02 e 03, usar blocos de `Decisão` + `Custo / Trade-off`.
3. **Menos texto de processo, mais evidência:** Nas etapas de UI e testes, priorizar capturas reais, fluxos visuais, comparativos de wireframe vs. tela final (slider simples em CSS/JS) e trechos curtos de falas de usuários.
4. **Capas mais marcantes na Home:** Quando o case tiver telas finais, substituir os mockups abstratos em CSS por recortes reais das interfaces.
5. **Linguagem direta e sem excessos:** Manter os blocos focados em problema, evidência, decisão e resultado, evitando descrições redundantes de etapa e sem uso de travessões.
