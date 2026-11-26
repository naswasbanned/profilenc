# Graph Report - profile  (2026-11-26)

## Corpus Check
- 212 files · ~135,153 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 95 file(s) not represented in the graph (top: .css 88, (none) 6, .conf 1)

## Summary
- 1007 nodes · 2424 edges · 39 communities (37 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `05ec0ba6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routes/inbox.js
- lucide-react
- EditorSearchPalette.jsx
- package.json
- routes/stats.js
- LandingPage.jsx
- useAuth
- AuthContext.jsx
- blockSchemas/index.js
- lib/patchNotes.js
- routes/auth.js
- ogImageService.js
- src/index.js
- LandingBottomNav.jsx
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
- floatingPlayer.js
- rateLimit.js
- server/package.json
- imageEdit.js
- dependencies
- devDependencies
- App.jsx
- ProfileCanvas.jsx
- scripts
- ContactBlock.jsx
- vite.config.js
- card.jsx
- ContentPanel.jsx
- eslint.config.js
- react

## God Nodes (most connected - your core abstractions)
1. `react` - 76 edges
2. `lucide-react` - 60 edges
3. `framer-motion` - 42 edges
4. `apiFetch()` - 29 edges
5. `useAuth()` - 27 edges
6. `vitest` - 26 edges
7. `query()` - 25 edges
8. `safeUrl()` - 25 edges
9. `react-router-dom` - 20 edges
10. `getIcon()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `usageFor()` --calls--> `query()`  [EXTRACTED]
  server/src/routes/images.js → server/src/config/db.js
- `loadPublicProfile()` --calls--> `query()`  [EXTRACTED]
  server/src/routes/og.js → server/src/config/db.js
- `loadPatchNotes()` --calls--> `query()`  [EXTRACTED]
  server/src/services/patchNotesService.js → server/src/config/db.js
- `withHandler()` --indirect_call--> `auth()`  [INFERRED]
  server/test/suggestUsers.check.js → server/src/middleware/auth.js
- `CanvasPortal()` --calls--> `useTheme()`  [EXTRACTED]
  src/components/Blocks/CanvasPortal.jsx → src/contexts/ThemeContext.jsx

## Import Cycles
- None detected.

## Communities (39 total, 2 thin omitted)

### Community 0 - "routes/inbox.js"
Cohesion: 0.13
Nodes (18): ref_node_http, createSuggestHandler(), escapeLike(), normalizePrefix(), SUGGEST_LIMIT, SUGGEST_MAX_QUERY, SUGGEST_MIN, auth() (+10 more)

### Community 1 - "lucide-react"
Cohesion: 0.06
Nodes (61): framer-motion, lucide-react, blockComponentMap, blockIconMap, blockVariants, renderBlockIcon(), BlockIdContext, CanvasPortal() (+53 more)

### Community 2 - "EditorSearchPalette.jsx"
Cohesion: 0.18
Nodes (14): EditorSearchPalette(), getRecent(), ICON_MAP, pushRecent(), ACCOUNT_ENTRIES, ACTION_ENTRIES, BLOCK_TYPE_ENTRIES, buildSearchEntries() (+6 more)

### Community 3 - "package.json"
Cohesion: 0.11
Nodes (17): name, private, type, version, fast-check, @fontsource/crimson-text, @fontsource/dm-mono, @fontsource/dm-sans (+9 more)

### Community 4 - "routes/stats.js"
Cohesion: 0.36
Nodes (7): isBotUserAgent(), MAX_TARGET_LENGTH, parseDays(), parseStatEvent(), STAT_KINDS, statsLimiter, router

### Community 5 - "LandingPage.jsx"
Cohesion: 0.15
Nodes (18): HEADING_VARIANTS, RevealHeading(), WORD_VARIANTS, CreatorProfileCard(), ThreeDProfiles(), apiFetch(), initialLandingConfig(), LANDING_DEFAULTS (+10 more)

### Community 6 - "useAuth"
Cohesion: 0.20
Nodes (16): AccountSettingsModal(), AddBlockModal(), BLOCK_PRESETS, BlockEditorModal(), getBlockSchema(), DeleteBlockModal(), src_components_editor_editor, EditorOverlay() (+8 more)

### Community 7 - "AuthContext.jsx"
Cohesion: 0.30
Nodes (9): AuthContext, AuthProvider(), API_BASE, ApiError, apiJson(), clearStoredToken(), getStoredToken(), storeToken() (+1 more)

### Community 8 - "blockSchemas/index.js"
Cohesion: 0.07
Nodes (21): cardsGrid, contact, events, featuredVideo, flipCards, gallery, githubHeatmap, hero (+13 more)

### Community 9 - "lib/patchNotes.js"
Cohesion: 0.19
Nodes (19): MANUAL_PATCH_NOTES, CHANGE_TYPES, compareNewestFirst(), dateValue(), DEFAULT_STATUS, findManualNote(), LATEST_STATUS, mergePatchNotes() (+11 more)

### Community 10 - "routes/auth.js"
Cohesion: 0.10
Nodes (21): ref_node_assert, ref_node_test, checkLength(), firstLengthError(), isOwnUploadUrl(), isSafeUrl(), LIMITS, SAFE_PROTOCOLS (+13 more)

### Community 11 - "ogImageService.js"
Cohesion: 0.13
Nodes (31): absoluteImage(), escapeHtml(), findJournalEntry(), renderOgHtml(), summarize(), AVATAR_BOX, CARD_H, CARD_W (+23 more)

### Community 12 - "src/index.js"
Cohesion: 0.15
Nodes (18): query(), runMigrations(), DEFAULT_LANDING_SETTINGS, seedBootstrap(), seedTemplates(), TEMPLATES, app, __dirname (+10 more)

### Community 13 - "LandingBottomNav.jsx"
Cohesion: 0.50
Nodes (3): LandingBottomNav(), SECTION_TABS, TAP

### Community 14 - "dependencies"
Cohesion: 0.10
Nodes (18): dependencies, bcrypt, cors, express, express-rate-limit, helmet, jsonwebtoken, multer (+10 more)

### Community 15 - "WinnerSection.jsx"
Cohesion: 0.05
Nodes (35): createConfetti(), FALLBACK_COLORS, readConfettiPalette(), TrophyArt(), useOverlayLock(), alreadyCelebrated(), markCelebrated(), useWinnerCelebration() (+27 more)

### Community 16 - "SchemaBlockForm.jsx"
Cohesion: 0.06
Nodes (47): SkillsBlock(), ChecklistField(), makeTaskId(), ChoiceField(), Field(), IconPickerField(), ImageField(), ImageListField() (+39 more)

### Community 17 - "React + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + Vite

### Community 18 - "lib/inbox.js"
Cohesion: 0.13
Nodes (32): InboxAvatar(), InboxCompose(), MAX_LENGTH, InboxMessageList(), InboxReader(), InboxSection(), readError(), EMPTY_TEXT (+24 more)

### Community 19 - "ThemePanel.jsx"
Cohesion: 0.05
Nodes (58): ColorInput(), groupTitle, muted, NavigationSection(), BG_POSITION_OPTIONS, BODY_FONT_GROUPS, BORDER_STYLE_OPTIONS, BUTTON_STYLE_OPTIONS (+50 more)

### Community 20 - "DashboardPage.jsx"
Cohesion: 0.17
Nodes (16): react-router-dom, AdminDashboardPage, MobileBrandBar(), MobileDock(), DASHBOARD_TABS, formatUnreadBadge(), nextTabId(), resolveDashboardTab() (+8 more)

### Community 21 - "how-it-works.jsx"
Cohesion: 0.16
Nodes (11): CARD_VARIANTS, CHANGE_VARIANTS, CHANGES_VARIANTS, EASE_OUT, HowItWorks(), layoutCards(), PatchBoard(), PIN_VARIANTS (+3 more)

### Community 22 - "db.js"
Cohesion: 0.19
Nodes (12): express, pool, PUBLIC_PROFILE_COLUMNS, resolvePublicBio(), toPublicProfile(), adminOnly(), optionalAuth(), ownerOnly() (+4 more)

### Community 23 - "images.js"
Cohesion: 0.07
Nodes (29): IMPORTANT: keep the reminder string free of backticks and $(...) constructs., ref_fs, ref_path, sharp, ref_url, uuid, suggestionLimiter, __dirname (+21 more)

### Community 24 - "floatingPlayer.js"
Cohesion: 0.23
Nodes (15): RangeField(), FLOAT_ALIGNS, FLOAT_DESIGN_SIZE, FLOAT_EDGES, FLOAT_SIZE_DEFAULT, FLOAT_SIZE_MAX, FLOAT_SIZE_MIN, FLOAT_SIZE_STEP (+7 more)

### Community 25 - "rateLimit.js"
Cohesion: 0.14
Nodes (16): ref_crypto, clientIp(), normalizeAddress(), req(), byClient(), dmPairLimiter, dmUserLimiter, imageUploadLimiter (+8 more)

### Community 26 - "server/package.json"
Cohesion: 0.12
Nodes (14): bcrypt, cors, express-rate-limit, helmet, jsonwebtoken, multer, pg, name (+6 more)

### Community 27 - "imageEdit.js"
Cohesion: 0.10
Nodes (46): FreeCropHandles(), HANDLES, ADJUSTMENT_FIELDS, computeFreeBounds(), FOCUSABLE_SELECTOR, ImageEditor(), seedFreeSize(), stopPropagation() (+38 more)

### Community 28 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @fontsource/crimson-text, @fontsource/dm-mono, @fontsource/dm-sans, @fontsource/jetbrains-mono, @fontsource/orbitron, @fontsource-variable/fraunces, framer-motion (+8 more)

### Community 29 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, fast-check, globals, @types/react (+4 more)

### Community 30 - "App.jsx"
Cohesion: 0.14
Nodes (15): react-dom, App(), CommunityPage, DashboardPage, EditorPage, LoginPage, ProfilePage, RegisterPage (+7 more)

### Community 31 - "ProfileCanvas.jsx"
Cohesion: 0.08
Nodes (39): vitest, BlockRenderer(), src_components_blocks_blocks, getEntryDateValue(), JournalBlock(), MOOD_OPTIONS, parseInlineMarkdown(), renderJournalMarkdown() (+31 more)

### Community 32 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, test

### Community 34 - "ContactBlock.jsx"
Cohesion: 0.48
Nodes (4): ContactBlock(), DEFAULT_MAX, loadTurnstile(), contactPlaceholder()

### Community 37 - "card.jsx"
Cohesion: 0.29
Nodes (6): Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle

### Community 40 - "eslint.config.js"
Cohesion: 0.33
Nodes (5): eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals

### Community 43 - "react"
Cohesion: 0.15
Nodes (8): react, ImageEditor, LazyImageEditor(), Avatar, AvatarFallback, AvatarImage, ContainerScroll(), ContainerScrollContext

## Knowledge Gaps
- **233 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+228 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 308 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `ProfileCanvas.jsx` to `lucide-react`, `ContactBlock.jsx`, `package.json`, `routes/stats.js`, `lib/patchNotes.js`, `routes/auth.js`, `ogImageService.js`, `lib/inbox.js`, `ThemePanel.jsx`, `DashboardPage.jsx`, `db.js`, `images.js`, `floatingPlayer.js`, `rateLimit.js`, `server/package.json`, `imageEdit.js`?**
  _High betweenness centrality (0.288) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `lucide-react`, `EditorSearchPalette.jsx`, `package.json`, `LandingPage.jsx`, `useAuth`, `AuthContext.jsx`, `LandingBottomNav.jsx`, `WinnerSection.jsx`, `SchemaBlockForm.jsx`, `lib/inbox.js`, `ThemePanel.jsx`, `DashboardPage.jsx`, `how-it-works.jsx`, `floatingPlayer.js`, `imageEdit.js`, `App.jsx`, `ProfileCanvas.jsx`, `ContactBlock.jsx`, `card.jsx`, `ContentPanel.jsx`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `ContactBlock.jsx`, `package.json`, `EditorSearchPalette.jsx`, `LandingPage.jsx`, `useAuth`, `ContentPanel.jsx`, `react`, `LandingBottomNav.jsx`, `WinnerSection.jsx`, `SchemaBlockForm.jsx`, `lib/inbox.js`, `ThemePanel.jsx`, `DashboardPage.jsx`, `how-it-works.jsx`, `imageEdit.js`, `App.jsx`, `ProfileCanvas.jsx`?**
  _High betweenness centrality (0.187) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _233 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routes/inbox.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12987012987012986 - nodes in this community are weakly interconnected._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.05584192439862543 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._