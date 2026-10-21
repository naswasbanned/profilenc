# Graph Report - profile  (2026-10-20)

## Corpus Check
- 203 files · ~129,414 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 92 file(s) not represented in the graph (top: .css 85, (none) 6, .conf 1)

## Summary
- 980 nodes · 2343 edges · 42 communities (41 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4e4a5a3f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routes/inbox.js
- BlockRenderer.jsx
- EditorSearchPalette.jsx
- package.json
- routes/stats.js
- LandingPage.jsx
- lucide-react
- apiFetch
- blockSchemas/index.js
- lib/patchNotes.js
- vitest
- ogImageService.js
- src/index.js
- useAuth
- dependencies
- WinnerSection.jsx
- SchemaBlockForm.jsx
- React + Vite
- lib/inbox.js
- ThemePanel.jsx
- DashboardPage.jsx
- how-it-works.jsx
- db.js
- images.js
- MusicPlayerBlock.jsx
- rateLimit.js
- server/package.json
- imageEdit.js
- dependencies
- devDependencies
- App.jsx
- scripts
- scripts
- GitHubHeatmapBlock.jsx
- ContactBlock.jsx
- suggestUsers.js
- vite.config.js
- card.jsx
- gearIconUtils.jsx
- react
- eslint.config.js
- avatar.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 73 edges
2. `lucide-react` - 57 edges
3. `framer-motion` - 39 edges
4. `apiFetch()` - 29 edges
5. `useAuth()` - 27 edges
6. `query()` - 25 edges
7. `vitest` - 24 edges
8. `safeUrl()` - 23 edges
9. `react-router-dom` - 20 edges
10. `express` - 15 edges

## Surprising Connections (you probably didn't know these)
- `usageFor()` --calls--> `query()`  [EXTRACTED]
  server/src/routes/images.js → server/src/config/db.js
- `loadPublicProfile()` --calls--> `query()`  [EXTRACTED]
  server/src/routes/og.js → server/src/config/db.js
- `loadPatchNotes()` --calls--> `query()`  [EXTRACTED]
  server/src/services/patchNotesService.js → server/src/config/db.js
- `withHandler()` --indirect_call--> `auth()`  [INFERRED]
  server/test/suggestUsers.check.js → server/src/middleware/auth.js
- `ContactBlock()` --calls--> `useAuth()`  [EXTRACTED]
  src/components/Blocks/ContactBlock.jsx → src/contexts/AuthContext.jsx

## Import Cycles
- None detected.

## Communities (42 total, 1 thin omitted)

### Community 0 - "routes/inbox.js"
Cohesion: 0.10
Nodes (22): ref_node_assert, ref_node_http, ref_node_test, LIMITS, DEFAULT_MAX, fail(), FIELD_TYPES, MODES (+14 more)

### Community 1 - "BlockRenderer.jsx"
Cohesion: 0.06
Nodes (62): blockComponentMap, blockIconMap, BlockRenderer(), blockVariants, renderBlockIcon(), src_components_blocks_blocks, BlockIdContext, CanvasPortal() (+54 more)

### Community 2 - "EditorSearchPalette.jsx"
Cohesion: 0.18
Nodes (14): EditorSearchPalette(), getRecent(), ICON_MAP, pushRecent(), ACCOUNT_ENTRIES, ACTION_ENTRIES, BLOCK_TYPE_ENTRIES, buildSearchEntries() (+6 more)

### Community 3 - "package.json"
Cohesion: 0.11
Nodes (17): name, private, type, version, fast-check, @fontsource/crimson-text, @fontsource/dm-mono, @fontsource/dm-sans (+9 more)

### Community 4 - "routes/stats.js"
Cohesion: 0.42
Nodes (6): isBotUserAgent(), MAX_TARGET_LENGTH, parseDays(), parseStatEvent(), STAT_KINDS, router

### Community 5 - "LandingPage.jsx"
Cohesion: 0.12
Nodes (17): CommunityPage, HEADING_VARIANTS, RevealHeading(), WORD_VARIANTS, CreatorProfileCard(), ThreeDProfiles(), ContainerScroll(), ContainerScrollContext (+9 more)

### Community 6 - "lucide-react"
Cohesion: 0.21
Nodes (16): framer-motion, lucide-react, AccountSettingsModal(), AddBlockModal(), BLOCK_PRESETS, BlockEditorModal(), getBlockSchema(), DeleteBlockModal() (+8 more)

### Community 7 - "apiFetch"
Cohesion: 0.19
Nodes (19): AuthContext, AuthProvider(), API_BASE, ApiError, apiFetch(), apiJson(), apiUrl(), clearStoredToken() (+11 more)

### Community 8 - "blockSchemas/index.js"
Cohesion: 0.08
Nodes (18): cardsGrid, contact, events, featuredVideo, gallery, githubHeatmap, hero, SCHEMAS (+10 more)

### Community 9 - "lib/patchNotes.js"
Cohesion: 0.19
Nodes (19): MANUAL_PATCH_NOTES, CHANGE_TYPES, compareNewestFirst(), dateValue(), DEFAULT_STATUS, findManualNote(), LATEST_STATUS, mergePatchNotes() (+11 more)

### Community 10 - "vitest"
Cohesion: 0.14
Nodes (10): vitest, checkLength(), firstLengthError(), isOwnUploadUrl(), isSafeUrl(), SAFE_PROTOCOLS, cards, fixture (+2 more)

### Community 11 - "ogImageService.js"
Cohesion: 0.13
Nodes (31): absoluteImage(), escapeHtml(), findJournalEntry(), renderOgHtml(), summarize(), AVATAR_BOX, CARD_H, CARD_W (+23 more)

### Community 12 - "src/index.js"
Cohesion: 0.17
Nodes (16): query(), runMigrations(), DEFAULT_LANDING_SETTINGS, seedBootstrap(), seedTemplates(), TEMPLATES, app, __dirname (+8 more)

### Community 13 - "useAuth"
Cohesion: 0.21
Nodes (12): RegisterPage, ImageUploadPicker(), LandingBottomNav(), SECTION_TABS, TAP, useAuth(), useUiTheme(), src_pages_authpages (+4 more)

### Community 14 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, bcrypt, cors, express, express-rate-limit, helmet, jsonwebtoken, multer (+3 more)

### Community 15 - "WinnerSection.jsx"
Cohesion: 0.05
Nodes (35): createConfetti(), FALLBACK_COLORS, readConfettiPalette(), TrophyArt(), useOverlayLock(), alreadyCelebrated(), markCelebrated(), useWinnerCelebration() (+27 more)

### Community 16 - "SchemaBlockForm.jsx"
Cohesion: 0.06
Nodes (46): SkillsBlock(), ChecklistField(), makeTaskId(), ChoiceField(), Field(), IconPickerField(), ImageField(), ImageListField() (+38 more)

### Community 17 - "React + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + Vite

### Community 18 - "lib/inbox.js"
Cohesion: 0.13
Nodes (32): InboxAvatar(), InboxCompose(), MAX_LENGTH, InboxMessageList(), InboxReader(), InboxSection(), readError(), EMPTY_TEXT (+24 more)

### Community 19 - "ThemePanel.jsx"
Cohesion: 0.06
Nodes (56): ColorInput(), groupTitle, muted, NavigationSection(), BODY_FONT_GROUPS, BORDER_STYLE_OPTIONS, BUTTON_STYLE_OPTIONS, CURATED_PAIRINGS (+48 more)

### Community 20 - "DashboardPage.jsx"
Cohesion: 0.20
Nodes (13): react-router-dom, AdminDashboardPage, MobileBrandBar(), MobileDock(), DASHBOARD_TABS, formatUnreadBadge(), nextTabId(), resolveDashboardTab() (+5 more)

### Community 21 - "how-it-works.jsx"
Cohesion: 0.16
Nodes (11): CARD_VARIANTS, CHANGE_VARIANTS, CHANGES_VARIANTS, EASE_OUT, HowItWorks(), layoutCards(), PatchBoard(), PIN_VARIANTS (+3 more)

### Community 22 - "db.js"
Cohesion: 0.19
Nodes (12): express, pg, pool, PUBLIC_PROFILE_COLUMNS, resolvePublicBio(), toPublicProfile(), adminOnly(), optionalAuth() (+4 more)

### Community 23 - "images.js"
Cohesion: 0.07
Nodes (28): IMPORTANT: keep the reminder string free of backticks and $(...) constructs., ref_fs, multer, ref_path, sharp, ref_url, uuid, suggestionLimiter (+20 more)

### Community 24 - "MusicPlayerBlock.jsx"
Cohesion: 0.15
Nodes (20): getTrackArtwork(), MusicPlayerBlock(), parseEmbedUrl(), PROVIDER_COLORS, PROVIDER_LABELS, RangeField(), FLOAT_ALIGNS, FLOAT_DESIGN_SIZE (+12 more)

### Community 25 - "rateLimit.js"
Cohesion: 0.10
Nodes (24): ref_crypto, clientIp(), normalizeAddress(), req(), apiLimiter, byClient(), dmPairLimiter, dmUserLimiter (+16 more)

### Community 26 - "server/package.json"
Cohesion: 0.13
Nodes (12): bcrypt, cors, express-rate-limit, helmet, jsonwebtoken, name, private, type (+4 more)

### Community 27 - "imageEdit.js"
Cohesion: 0.08
Nodes (52): FreeCropHandles(), HANDLES, ADJUSTMENT_FIELDS, computeFreeBounds(), FOCUSABLE_SELECTOR, ImageEditor(), seedFreeSize(), stopPropagation() (+44 more)

### Community 28 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @fontsource/crimson-text, @fontsource/dm-mono, @fontsource/dm-sans, @fontsource/jetbrains-mono, @fontsource/orbitron, @fontsource-variable/fraunces, framer-motion (+8 more)

### Community 29 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, fast-check, globals, @types/react (+4 more)

### Community 30 - "App.jsx"
Cohesion: 0.22
Nodes (7): react-dom, App(), DashboardPage, EditorPage, LoginPage, ProfilePage, src_styles_global

### Community 31 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, dev, migrate, seed:bootstrap, seed:templates, start, test

### Community 32 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, test

### Community 33 - "GitHubHeatmapBlock.jsx"
Cohesion: 0.48
Nodes (5): computeStats(), fetchContributions(), formatDate(), getContributionLevel(), GitHubHeatmapBlock()

### Community 34 - "ContactBlock.jsx"
Cohesion: 0.48
Nodes (4): ContactBlock(), DEFAULT_MAX, loadTurnstile(), contactPlaceholder()

### Community 35 - "suggestUsers.js"
Cohesion: 0.38
Nodes (6): createSuggestHandler(), escapeLike(), normalizePrefix(), SUGGEST_LIMIT, SUGGEST_MAX_QUERY, SUGGEST_MIN

### Community 37 - "card.jsx"
Cohesion: 0.29
Nodes (6): Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle

### Community 38 - "gearIconUtils.jsx"
Cohesion: 0.38
Nodes (5): SpecsGridBlock(), GEAR_ICON_CATEGORIES, GEAR_ICON_COMPONENTS, GearIcon(), guessGearIcon()

### Community 39 - "react"
Cohesion: 0.22
Nodes (4): react, CONTENT_KEYS, DEFAULT_SECTIONS, LazyImageEditor()

### Community 40 - "eslint.config.js"
Cohesion: 0.33
Nodes (5): eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals

### Community 41 - "avatar.jsx"
Cohesion: 0.50
Nodes (3): Avatar, AvatarFallback, AvatarImage

## Knowledge Gaps
- **228 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+223 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 302 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `BlockRenderer.jsx`, `ContactBlock.jsx`, `package.json`, `routes/stats.js`, `lib/patchNotes.js`, `ogImageService.js`, `lib/inbox.js`, `ThemePanel.jsx`, `DashboardPage.jsx`, `db.js`, `images.js`, `MusicPlayerBlock.jsx`, `rateLimit.js`, `server/package.json`, `imageEdit.js`?**
  _High betweenness centrality (0.274) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `BlockRenderer.jsx`, `EditorSearchPalette.jsx`, `package.json`, `LandingPage.jsx`, `lucide-react`, `apiFetch`, `useAuth`, `WinnerSection.jsx`, `SchemaBlockForm.jsx`, `lib/inbox.js`, `ThemePanel.jsx`, `DashboardPage.jsx`, `how-it-works.jsx`, `MusicPlayerBlock.jsx`, `imageEdit.js`, `App.jsx`, `GitHubHeatmapBlock.jsx`, `ContactBlock.jsx`, `card.jsx`, `avatar.jsx`?**
  _High betweenness centrality (0.252) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `BlockRenderer.jsx`, `ContactBlock.jsx`, `package.json`, `GitHubHeatmapBlock.jsx`, `EditorSearchPalette.jsx`, `LandingPage.jsx`, `react`, `gearIconUtils.jsx`, `useAuth`, `WinnerSection.jsx`, `SchemaBlockForm.jsx`, `lib/inbox.js`, `ThemePanel.jsx`, `DashboardPage.jsx`, `how-it-works.jsx`, `MusicPlayerBlock.jsx`, `imageEdit.js`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _228 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routes/inbox.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `BlockRenderer.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05788149164950812 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._