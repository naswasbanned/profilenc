import { describe, it, expect } from 'vitest';
import {
  collectTabBackgroundImages,
  getCanvasBackground,
  getCanvasCardSurfaceVars,
  getCanvasStyleAttributes,
} from './canvasStyle';

describe('getCanvasBackground', () => {
  const baseTheme = {
    global: {
      backgroundColor: '#090a0f',
      backgroundImage: '/uploads/global.webp',
      backgroundPosition: 'center',
      backgroundOverlayOpacity: 0.75,
      backgroundOverlayColor: '#10121a',
      backgroundBlur: 4,
      cardBackground: '#12151e',
      glassBlur: 12,
    },
    tabs: {
      'tab-custom': {
        backgroundImageMode: 'custom',
        backgroundImage: '/uploads/tab2.webp',
        backgroundPosition: 'top',
        backgroundOverlayOpacity: 0.4,
        backgroundOverlayColor: '#201510',
        backgroundBlur: 8,
        backgroundColor: '#1a1210',
      },
      'tab-none': {
        backgroundImageMode: 'none',
        backgroundImage: 'none',
        backgroundColor: '#f5efdf',
      },
      'tab-legacy': {
        backgroundImage: '/uploads/legacy.webp',
      },
      'tab-legacy-none': {
        backgroundImage: 'none',
      },
    },
  };

  it('inherits global wallpaper when a tab has no override', () => {
    const bg = getCanvasBackground(baseTheme, 'tab-main');
    expect(bg.backgroundImageMode).toBe('inherit');
    expect(bg.backgroundImage).toBe('/uploads/global.webp');
    expect(bg.backgroundPosition).toBe('center');
    expect(bg.backgroundOverlayOpacity).toBe(0.75);
    expect(bg.backgroundBlur).toBe(4);
  });

  it('uses per-tab wallpaper, focal position, overlay, and blur in custom mode', () => {
    const bg = getCanvasBackground(baseTheme, 'tab-custom');
    expect(bg.backgroundImageMode).toBe('custom');
    expect(bg.backgroundImage).toBe('/uploads/tab2.webp');
    expect(bg.backgroundPosition).toBe('top');
    expect(bg.backgroundOverlayOpacity).toBe(0.4);
    expect(bg.backgroundOverlayColor).toBe('#201510');
    expect(bg.backgroundBlur).toBe(8);
    expect(bg.backgroundColor).toBe('#1a1210');
  });

  it('suppresses global wallpaper when tab mode is none', () => {
    const bg = getCanvasBackground(baseTheme, 'tab-none');
    expect(bg.backgroundImageMode).toBe('none');
    expect(bg.backgroundImage).toBeNull();
    expect(bg.backgroundColor).toBe('#f5efdf');
  });

  it('remains backward compatible with legacy tab backgroundImage strings', () => {
    expect(getCanvasBackground(baseTheme, 'tab-legacy').backgroundImage).toBe('/uploads/legacy.webp');
    expect(getCanvasBackground(baseTheme, 'tab-legacy-none').backgroundImage).toBeNull();
  });
});

describe('getCanvasCardSurfaceVars', () => {
  it('applies translucent color-mix when the active tab has a wallpaper and glassBlur > 0', () => {
    const theme = { global: { cardBackground: '#12151e', glassBlur: 12 } };
    const withImg = getCanvasCardSurfaceVars(theme, { backgroundImage: '/uploads/bg.webp' });
    expect(withImg['--card-bg']).toBe('color-mix(in srgb, #12151e 75%, transparent)');
    expect(withImg['--color-surface-raised']).toBe(withImg['--card-bg']);
  });

  it('keeps solid hex cards opaque when the active tab has no wallpaper', () => {
    const theme = { global: { cardBackground: '#12151e', glassBlur: 12 } };
    const withoutImg = getCanvasCardSurfaceVars(theme, { backgroundImage: null });
    expect(withoutImg['--card-bg']).toBe('#12151e');
  });

  it('keeps solid hex cards opaque when glassBlur is 0', () => {
    const theme = { global: { cardBackground: '#fffaf0', glassBlur: 0 } };
    const withImg = getCanvasCardSurfaceVars(theme, { backgroundImage: '/uploads/bg.webp' });
    expect(withImg['--card-bg']).toBe('#fffaf0');
  });
});

describe('collectTabBackgroundImages', () => {
  it('collects unique wallpaper URLs and ignores none sentinels', () => {
    const urls = collectTabBackgroundImages({
      global: { backgroundImage: '/uploads/global.webp' },
      tabs: {
        a: { backgroundImageMode: 'custom', backgroundImage: '/uploads/tab-a.webp' },
        b: { backgroundImageMode: 'none', backgroundImage: '/uploads/ignored.webp' },
        c: { backgroundImage: 'none' },
        d: { backgroundImage: '/uploads/global.webp' },
      },
    });
    expect(urls).toEqual(['/uploads/global.webp', '/uploads/tab-a.webp']);
  });
});

describe('getCanvasStyleAttributes & ambientEffect resolution', () => {
  it('defaults new surface and heading attributes to neutral values for existing presets', () => {
    const attrs = getCanvasStyleAttributes({ global: { designStyle: 'field-notes' } });
    expect(attrs['data-card-surface']).toBe('default');
    expect(attrs['data-heading-effect']).toBe('none');
  });

  it('forwards explicit cardSurface and headingEffect for Frutiger Aero or custom themes', () => {
    const attrs = getCanvasStyleAttributes({
      global: {
        designStyle: 'frutiger-aero',
        cardSurface: 'aero-gloss',
        headingEffect: 'aero-emboss',
        pillStyle: 'aqua-gloss',
        buttonStyle: 'aero-gel',
        iconStyle: 'aqua-orb',
      },
    });
    expect(attrs).toEqual({
      'data-design-style': 'frutiger-aero',
      'data-pill-style': 'aqua-gloss',
      'data-button-style': 'aero-gel',
      'data-icon-style': 'aqua-orb',
      'data-card-surface': 'aero-gloss',
      'data-heading-effect': 'aero-emboss',
    });
  });

  it('resolves ambientEffect globally and supports per-tab override or opt-out', () => {
    const t = {
      global: { ambientEffect: 'aero-bubbles' },
      tabs: {
        t1: { ambientEffect: 'inherit' },
        t2: { ambientEffect: 'starfield' },
        t3: { ambientEffect: 'none' },
      },
    };
    expect(getCanvasBackground(t, 't1').ambientEffect).toBe('aero-bubbles');
    expect(getCanvasBackground(t, 't2').ambientEffect).toBe('starfield');
    expect(getCanvasBackground(t, 't3').ambientEffect).toBe('none');
    expect(getCanvasBackground({}, 't1').ambientEffect).toBe('none');
  });
});
