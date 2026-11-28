# Graph Report - plivaro  (2026-11-28)

## Corpus Check
- 42 files · ~16,135 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .example 1, (none) 1, .css 1)

## Summary
- 221 nodes · 557 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `25cfb9cd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- next-intl
- site.ts
- package.json
- ProposalForm.tsx
- [slug]/page.tsx
- compilerOptions
- politica-privacidade-cookies/page.tsx
- Plivaro
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `next-intl` - 27 edges
2. `Link` - 17 edges
3. `lucide-react` - 17 edges
4. `compilerOptions` - 16 edges
5. `SectionHeader()` - 15 edges
6. `Footer()` - 12 edges
7. `serviceHref()` - 12 edges
8. `ProposalForm()` - 11 edges
9. `routing` - 11 edges
10. `site` - 11 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `alternates()`  [EXTRACTED]
  app/[locale]/layout.tsx → i18n/navigation.ts
- `Home()` --calls--> `Footer()`  [EXTRACTED]
  app/[locale]/page.tsx → components/Footer.tsx
- `Home()` --calls--> `Header()`  [EXTRACTED]
  app/[locale]/page.tsx → components/Header.tsx
- `Home()` --calls--> `JsonLd()`  [EXTRACTED]
  app/[locale]/page.tsx → components/JsonLd.tsx
- `generateMetadata()` --calls--> `alternates()`  [EXTRACTED]
  app/[locale]/politica-privacidade-cookies/page.tsx → i18n/navigation.ts

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "next-intl"
Cohesion: 0.08
Nodes (28): generateMetadata(), jakarta, viewport, generateImageMetadata(), Image(), resolveLocale(), size, generateMetadata() (+20 more)

### Community 1 - "site.ts"
Cohesion: 0.12
Nodes (31): Home(), guarantees, Hero(), lineBreak(), stats, Process(), ProposalSection(), trustItems (+23 more)

### Community 2 - "package.json"
Cohesion: 0.07
Nodes (36): eslintConfig, dependencies, lucide-react@^1.74.0, next@16.4.6, next-intl@^4.15.3, react@19.3.0, react-dom@19.3.0, resend@^4.8.0 (+28 more)

### Community 3 - "ProposalForm.tsx"
Cohesion: 0.12
Nodes (28): buildEmailHtml(), buildEmailText(), escapeHtml(), isRateLimited(), LABELS, POST(), respond(), submissions (+20 more)

### Community 4 - "[slug]/page.tsx"
Cohesion: 0.19
Nodes (15): generateMetadata(), Params, resolveService(), ServiceBottom(), ServicePage(), ServiceTop(), JsonLd(), ServiceBenefits() (+7 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 6 - "politica-privacidade-cookies/page.tsx"
Cohesion: 0.31
Nodes (12): Article(), BulletList(), privacyEmailLink(), PrivacyPolicyPage(), sections, bold(), Footer(), FooterCol() (+4 more)

### Community 7 - "Plivaro"
Cohesion: 0.33
Nodes (5): Deploy na Vercel, Estrutura, Plivaro, Rodando localmente, Variáveis de ambiente

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next-intl` connect `next-intl` to `site.ts`, `package.json`, `ProposalForm.tsx`, `[slug]/page.tsx`, `politica-privacidade-cookies/page.tsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.08484848484848485 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `site.ts` to `next-intl`, `package.json`, `ProposalForm.tsx`, `politica-privacidade-cookies/page.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `site.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12222222222222222 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next-intl` to `package.json`, `[slug]/page.tsx`, `politica-privacidade-cookies/page.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Should `ProposalForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11693548387096774 - nodes in this community are weakly interconnected._