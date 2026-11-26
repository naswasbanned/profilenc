# Graph Report - profile  (2026-11-26)

## Corpus Check
- 213 files · ~138,710 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 98 file(s) not represented in the graph (top: .css 91, (none) 6, .conf 1)

## Summary
- 1018 nodes · 2454 edges · 45 communities (44 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ded57307`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routes/inbox.js
- safeUrl
- EditorSearchPalette.jsx
- package.json
- routes/stats.js
- BlockRenderer.jsx
- react
- JournalBlock.jsx
- blockSchemas/index.js
- LandingPage.jsx
- rateLimit.js
- ogImageService.js
- src/index.js
- navStyle.js
- dependencies
- WinnerSection.jsx
- SchemaBlockForm.jsx
- React + Vite
- lib/inbox.js
- ThemePanel.jsx
- framer-motion
- validateSubmission.js
- express
- images.js
- floatingPlayer.js
- messages.js
- ThemeContext.jsx
- imageEdit.js
- dependencies
- devDependencies
- DashboardPage.jsx
- vitest
- scripts
- color.js
- MusicPlayerBlock.jsx
- routes/stats.test.js
- vite.config.js
- card.jsx
- server/package.json
- GitHubHeatmapBlock.jsx
- gearIconUtils.jsx
- EventsBlock.jsx
- ProfileBackgroundLayer.jsx
- avatar.jsx
- PinboardBlock.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 77 edges
2. `lucide-react` - 61 edges
3. `framer-motion` - 42 edges
4. `useAuth()` - 29 edges
5. `apiFetch()` - 29 edges
6. `vitest` - 26 edges
7. `query()` - 25 edges
8. `safeUrl()` - 25 edges
9. `react-router-dom` - 21 edges
10. `useUiTheme()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `usageFor()` --calls--> `query()`  [EXTRACTED]
  server/src/routes/images.js → server/src/config/db.js
- `loadPublicProfile()` --calls--> `query()`  [EXTRACTED]
  server/src/routes/og.js → server/src/config/db.js
- `loadPatchNotes()` --calls--> `query()`  [EXTRACTED]
  server/src/services/patchNotesService.js → server/src/config/db.js
- `withHandler()` --indirect_call--> `auth()`  [INFERRED]
  server/test/suggestUsers.check.js → server/src/middleware/auth.js
- `byClient()` --calls--> `clientIp()`  [EXTRACTED]
  server/src/middleware/rateLimit.js → server/src/middleware/clientIp.js

## Import Cycles
- None detected.

## Communities (45 total, 1 thin omitted)

### Community 0 - "routes/inbox.js"
Cohesion: 0.13
Nodes (18): ref_node_http, createSuggestHandler(), escapeLike(), normalizePrefix(), SUGGEST_LIMIT, SUGGEST_MAX_QUERY, SUGGEST_MIN, auth() (+10 more)

### Community 1 - "safeUrl"
Cohesion: 0.24
Nodes (11): FeaturedVideoBlock(), HeroBlock(), socialIcons, MediaReviewsBlock(), ServicesBlock(), VideoGalleryBlock(), OptimizedImage(), isSafeUrl() (+3 more)

### Community 2 - "EditorSearchPalette.jsx"
Cohesion: 0.18
Nodes (14): EditorSearchPalette(), getRecent(), ICON_MAP, pushRecent(), ACCOUNT_ENTRIES, ACTION_ENTRIES, BLOCK_TYPE_ENTRIES, buildSearchEntries() (+6 more)

### Community 3 - "package.json"
Cohesion: 0.11
Nodes (19): name, private, type, version, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh (+11 more)

### Community 4 - "routes/stats.js"
Cohesion: 0.42
Nodes (6): isBotUserAgent(), MAX_TARGET_LENGTH, parseDays(), parseStatEvent(), STAT_KINDS, router

### Community 5 - "BlockRenderer.jsx"
Cohesion: 0.15
Nodes (20): blockComponentMap, blockIconMap, BlockRenderer(), blockVariants, renderBlockIcon(), src_components_blocks_blocks, FlipCardsBlock(), RATIO_CLASS (+12 more)

### Community 6 - "react"
Cohesion: 0.19
Nodes (12): lucide-react, react, react-dom, BlockIdContext, CanvasPortal(), CardsGridBlock(), GalleryBlock(), TimelineBlock() (+4 more)

### Community 7 - "JournalBlock.jsx"
Cohesion: 0.28
Nodes (11): getEntryDateValue(), JournalBlock(), MOOD_OPTIONS, parseInlineMarkdown(), renderJournalMarkdown(), entryIdFromPath(), entryShareUrl(), isProfilePath() (+3 more)

### Community 8 - "blockSchemas/index.js"
Cohesion: 0.07
Nodes (22): BlockEditorModal(), cardsGrid, contact, events, featuredVideo, flipCards, gallery, githubHeatmap (+14 more)

### Community 9 - "LandingPage.jsx"
Cohesion: 0.06
Nodes (46): MANUAL_PATCH_NOTES, CHANGE_TYPES, compareNewestFirst(), dateValue(), DEFAULT_STATUS, findManualNote(), LATEST_STATUS, mergePatchNotes() (+38 more)

### Community 10 - "rateLimit.js"
Cohesion: 0.11
Nodes (23): checkLength(), firstLengthError(), isOwnUploadUrl(), isSafeUrl(), SAFE_PROTOCOLS, apiLimiter, byClient(), dmPairLimiter (+15 more)

### Community 11 - "ogImageService.js"
Cohesion: 0.13
Nodes (31): absoluteImage(), escapeHtml(), findJournalEntry(), renderOgHtml(), summarize(), AVATAR_BOX, CARD_H, CARD_W (+23 more)

### Community 12 - "src/index.js"
Cohesion: 0.17
Nodes (16): pg, pool, query(), runMigrations(), DEFAULT_LANDING_SETTINGS, seedBootstrap(), seedTemplates(), TEMPLATES (+8 more)

### Community 13 - "navStyle.js"
Cohesion: 0.14
Nodes (22): groupTitle, muted, NavigationSection(), AUTO_LOOK, BAKED, custom(), customNavColor(), hasNavCustomization() (+14 more)

### Community 14 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, bcrypt, cors, express, express-rate-limit, helmet, jsonwebtoken, multer (+3 more)

### Community 15 - "WinnerSection.jsx"
Cohesion: 0.05
Nodes (39): lenis, ChampionPage, createConfetti(), FALLBACK_COLORS, readConfettiPalette(), TrophyArt(), useOverlayLock(), alreadyCelebrated() (+31 more)

### Community 16 - "SchemaBlockForm.jsx"
Cohesion: 0.06
Nodes (44): SkillsBlock(), ChecklistField(), makeTaskId(), ChoiceField(), Field(), IconPickerField(), ImageField(), ImageListField() (+36 more)

### Community 17 - "React + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + Vite

### Community 18 - "lib/inbox.js"
Cohesion: 0.13
Nodes (32): InboxAvatar(), InboxCompose(), MAX_LENGTH, InboxMessageList(), InboxReader(), InboxSection(), readError(), EMPTY_TEXT (+24 more)

### Community 19 - "ThemePanel.jsx"
Cohesion: 0.08
Nodes (21): ColorInput(), AMBIENT_EFFECT_OPTIONS, BG_POSITION_OPTIONS, BODY_FONT_GROUPS, BORDER_STYLE_OPTIONS, BUTTON_STYLE_OPTIONS, CARD_SURFACE_OPTIONS, CURATED_PAIRINGS (+13 more)

### Community 20 - "framer-motion"
Cohesion: 0.12
Nodes (11): framer-motion, CATEGORY_COLORS, CATEGORY_ICONS, MilestonesBlock(), DECK_RATIOS, DECK_SIZES, StackedDeckBlock(), makeItemId() (+3 more)

### Community 21 - "validateSubmission.js"
Cohesion: 0.18
Nodes (10): ref_node_assert, ref_node_test, LIMITS, DEFAULT_MAX, fail(), FIELD_TYPES, MODES, validateSubmission() (+2 more)

### Community 22 - "express"
Cohesion: 0.18
Nodes (12): express, PUBLIC_PROFILE_COLUMNS, resolvePublicBio(), toPublicProfile(), adminOnly(), optionalAuth(), ownerOnly(), NOTE: Must be defined BEFORE /:slug route to prevent Express shadowing. (+4 more)

### Community 23 - "images.js"
Cohesion: 0.06
Nodes (32): IMPORTANT: keep the reminder string free of backticks and $(...) constructs., ref_fs, multer, ref_path, sharp, ref_url, uuid, suggestionLimiter (+24 more)

### Community 24 - "floatingPlayer.js"
Cohesion: 0.21
Nodes (16): musicPlayer, RangeField(), FLOAT_ALIGNS, FLOAT_DESIGN_SIZE, FLOAT_EDGES, FLOAT_SIZE_DEFAULT, FLOAT_SIZE_MAX, FLOAT_SIZE_MIN (+8 more)

### Community 25 - "messages.js"
Cohesion: 0.23
Nodes (6): ref_crypto, clientIp(), normalizeAddress(), req(), messageLimiter, router

### Community 26 - "ThemeContext.jsx"
Cohesion: 0.24
Nodes (12): ThemePanel(), applyCSSVars(), deepMerge(), DEFAULT_THEME, FIELD_NOTES_THEME, getNestedValue(), loadGoogleFont(), removeCSSVars() (+4 more)

### Community 27 - "imageEdit.js"
Cohesion: 0.08
Nodes (53): fast-check, react-easy-crop, FreeCropHandles(), HANDLES, ADJUSTMENT_FIELDS, computeFreeBounds(), FOCUSABLE_SELECTOR, ImageEditor() (+45 more)

### Community 28 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @fontsource/crimson-text, @fontsource/dm-mono, @fontsource/dm-sans, @fontsource/jetbrains-mono, @fontsource/orbitron, @fontsource-variable/fraunces, framer-motion (+8 more)

### Community 29 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, fast-check, globals, @types/react (+4 more)

### Community 30 - "DashboardPage.jsx"
Cohesion: 0.06
Nodes (67): react-router-dom, AdminDashboardPage, App(), CommunityPage, DashboardPage, EditorPage, LoginPage, ProfilePage (+59 more)

### Community 31 - "vitest"
Cohesion: 0.30
Nodes (10): vitest, BlockEditorWorkbench(), prefersPreviewOpen(), ProfileCanvas(), useTheme(), collectTabBackgroundImages(), getCanvasBackground(), getCanvasCardSurfaceVars() (+2 more)

### Community 32 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, test

### Community 33 - "color.js"
Cohesion: 0.56
Nodes (7): channel(), contrastRatio(), isLightColor(), luminance(), parseColor(), readableOn(), textOn()

### Community 34 - "MusicPlayerBlock.jsx"
Cohesion: 0.32
Nodes (5): getTrackArtwork(), MusicPlayerBlock(), parseEmbedUrl(), PROVIDER_COLORS, PROVIDER_LABELS

### Community 35 - "routes/stats.test.js"
Cohesion: 0.33
Nodes (4): jsonwebtoken, calls, settle(), track()

### Community 37 - "card.jsx"
Cohesion: 0.29
Nodes (6): Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle

### Community 38 - "server/package.json"
Cohesion: 0.12
Nodes (15): bcrypt, cors, express-rate-limit, helmet, name, private, scripts, dev (+7 more)

### Community 39 - "GitHubHeatmapBlock.jsx"
Cohesion: 0.48
Nodes (5): computeStats(), fetchContributions(), formatDate(), getContributionLevel(), GitHubHeatmapBlock()

### Community 40 - "gearIconUtils.jsx"
Cohesion: 0.38
Nodes (5): SpecsGridBlock(), GEAR_ICON_CATEGORIES, GEAR_ICON_COMPONENTS, GearIcon(), guessGearIcon()

### Community 41 - "EventsBlock.jsx"
Cohesion: 0.60
Nodes (5): downloadIcsFile(), EventCardItem(), EventsBlock(), getGoogleCalendarUrl(), parseEventDate()

### Community 42 - "ProfileBackgroundLayer.jsx"
Cohesion: 0.40
Nodes (4): AERO_BUBBLES, ProfileBackgroundLayer(), toCssUrl(), Y2K_STARS

### Community 43 - "avatar.jsx"
Cohesion: 0.50
Nodes (3): Avatar, AvatarFallback, AvatarImage

### Community 44 - "PinboardBlock.jsx"
Cohesion: 0.50
Nodes (3): AUTO_TILTS, PinboardBlock(), resolveTilt()

## Knowledge Gaps
- **239 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+234 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 315 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `color.js`, `safeUrl`, `package.json`, `routes/stats.js`, `routes/stats.test.js`, `BlockRenderer.jsx`, `JournalBlock.jsx`, `LandingPage.jsx`, `rateLimit.js`, `ogImageService.js`, `navStyle.js`, `lib/inbox.js`, `express`, `images.js`, `floatingPlayer.js`, `messages.js`, `imageEdit.js`, `DashboardPage.jsx`?**
  _High betweenness centrality (0.290) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `safeUrl`, `EditorSearchPalette.jsx`, `package.json`, `BlockRenderer.jsx`, `JournalBlock.jsx`, `LandingPage.jsx`, `WinnerSection.jsx`, `SchemaBlockForm.jsx`, `lib/inbox.js`, `ThemePanel.jsx`, `framer-motion`, `floatingPlayer.js`, `ThemeContext.jsx`, `imageEdit.js`, `DashboardPage.jsx`, `vitest`, `MusicPlayerBlock.jsx`, `card.jsx`, `GitHubHeatmapBlock.jsx`, `EventsBlock.jsx`, `avatar.jsx`, `PinboardBlock.jsx`?**
  _High betweenness centrality (0.236) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `react` to `safeUrl`, `EditorSearchPalette.jsx`, `package.json`, `BlockRenderer.jsx`, `JournalBlock.jsx`, `LandingPage.jsx`, `navStyle.js`, `WinnerSection.jsx`, `SchemaBlockForm.jsx`, `lib/inbox.js`, `ThemePanel.jsx`, `framer-motion`, `imageEdit.js`, `DashboardPage.jsx`, `vitest`, `MusicPlayerBlock.jsx`, `GitHubHeatmapBlock.jsx`, `gearIconUtils.jsx`, `EventsBlock.jsx`, `PinboardBlock.jsx`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _239 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routes/inbox.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12987012987012986 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11428571428571428 - nodes in this community are weakly interconnected._
- **Should `blockSchemas/index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06968641114982578 - nodes in this community are weakly interconnected._