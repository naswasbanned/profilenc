/**
 * Style attributes that the profile canvas puts on its root element.
 *
 * Block styles key off these `data-*` values, so anything that renders a block
 * outside the canvas (the editor preview) has to apply the same set or the
 * block will look different from the published page.
 */
export function getCanvasStyleAttributes(theme) {
  const design = theme?.global?.designStyle || 'field-notes';

  const pillStyle = theme?.global?.pillStyle
    || (design === 'field-notes' ? 'editorial-bordered' : 'rounded-glow');

  let buttonStyle = theme?.global?.buttonStyle;
  if (!buttonStyle) {
    if (design === 'field-notes') buttonStyle = 'editorial-tactile';
    else if (design === 'neo-brutalist') buttonStyle = 'neo-brutalist';
    else if (design === 'midnight-violet') buttonStyle = 'rounded-glow';
    else buttonStyle = 'flat-border';
  }

  const iconStyle = theme?.global?.iconStyle
    || (design === 'field-notes' ? 'bordered-box' : 'glass-accent');

  const cardSurface = theme?.global?.cardSurface || 'default';
  const headingEffect = theme?.global?.headingEffect || 'none';

  return {
    'data-design-style': design,
    'data-pill-style': pillStyle,
    'data-button-style': buttonStyle,
    'data-icon-style': iconStyle,
    'data-card-surface': cardSurface,
    'data-heading-effect': headingEffect,
  };
}

/**
 * Background of a tab, falling back to the global theme values.
 * `tabId` may be undefined, in which case only the global values are used.
 *
 * Per-tab image mode supports three explicit states:
 * - `'inherit'` (default): uses `theme.global.backgroundImage`
 * - `'custom'`: uses `tabTheme.backgroundImage`
 * - `'none'`: hides any global background image on this tab
 */
export function getCanvasBackground(theme, tabId) {
  const tabTheme = tabId ? theme?.tabs?.[tabId] : null;
  const globalTheme = theme?.global || {};

  const rawTabImage = tabTheme?.backgroundImage;
  const mode =
    tabTheme?.backgroundImageMode === 'none'
    || tabTheme?.backgroundImageMode === 'custom'
    || tabTheme?.backgroundImageMode === 'inherit'
      ? tabTheme.backgroundImageMode
      : rawTabImage === 'none'
        ? 'none'
        : rawTabImage
          ? 'custom'
          : 'inherit';

  const backgroundImage =
    mode === 'none'
      ? null
      : mode === 'custom'
        ? (rawTabImage && rawTabImage !== 'none' ? rawTabImage : null)
        : (globalTheme.backgroundImage || null);

  return {
    backgroundColor: tabTheme?.backgroundColor || globalTheme.backgroundColor || '#090a0f',
    backgroundGradient: tabTheme?.backgroundGradient || globalTheme.backgroundGradient || null,
    // Per-tab override only. The global bar color is resolved by resolveNav (--nav-bar-bg).
    tabNavBackground: tabTheme?.tabNavBackground || null,
    backgroundImageMode: mode,
    backgroundImage,
    ambientEffect:
      tabTheme?.ambientEffect && tabTheme.ambientEffect !== 'inherit'
        ? tabTheme.ambientEffect
        : (globalTheme.ambientEffect || 'none'),
    backgroundPosition:
      (mode === 'custom' ? tabTheme?.backgroundPosition : null)
      || tabTheme?.backgroundPosition
      || globalTheme.backgroundPosition
      || 'center',
    backgroundOverlayOpacity:
      tabTheme?.backgroundOverlayOpacity ?? globalTheme.backgroundOverlayOpacity ?? 0.75,
    backgroundOverlayColor:
      tabTheme?.backgroundOverlayColor
      || (mode === 'custom' ? tabTheme?.backgroundColor : null)
      || globalTheme.backgroundOverlayColor
      || tabTheme?.backgroundColor
      || globalTheme.backgroundColor
      || '#090a0f',
    backgroundBlur: tabTheme?.backgroundBlur ?? globalTheme.backgroundBlur ?? 0,
  };
}

/**
 * Per-canvas card surface CSS variable overrides.
 *
 * When the active tab displays a background image and glass blur is active,
 * solid 6-digit hex card backgrounds become translucent so frosted glass shows
 * through; tabs without an image keep their crisp solid card surface.
 */
export function getCanvasCardSurfaceVars(theme, background) {
  const g = theme?.global || {};
  const cardBg = g.cardBackground || 'rgba(18, 21, 30, 0.82)';
  const blur = g.glassBlur ?? 12;

  let resolvedCardBg = cardBg;
  if (
    background?.backgroundImage
    && blur > 0
    && typeof cardBg === 'string'
    && cardBg.startsWith('#')
    && cardBg.length === 7
  ) {
    resolvedCardBg = `color-mix(in srgb, ${cardBg} 75%, transparent)`;
  }

  return {
    '--card-bg': resolvedCardBg,
    '--color-surface-raised': resolvedCardBg,
    '--color-surface-base': resolvedCardBg,
  };
}

/**
 * Collect unique background image URLs configured globally or per-tab so the
 * profile canvas can warm the browser cache before the visitor switches tabs.
 */
export function collectTabBackgroundImages(theme) {
  const urls = new Set();
  const add = (candidate) => {
    if (typeof candidate === 'string' && candidate.trim() && candidate !== 'none') {
      urls.add(candidate.trim());
    }
  };
  add(theme?.global?.backgroundImage);
  if (theme?.tabs && typeof theme.tabs === 'object') {
    Object.values(theme.tabs).forEach((t) => {
      if (t?.backgroundImageMode !== 'none') {
        add(t?.backgroundImage);
      }
    });
  }
  return Array.from(urls);
}
