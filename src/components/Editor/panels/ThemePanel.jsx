import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../../contexts/ThemeContext';
import { Sparkles, Type, Check, Layers, Palette, Square, FolderKanban, Image, Trash2, LayoutTemplate, ShieldCheck, Sliders, Compass, Info, RotateCcw } from 'lucide-react';
import ImageUploadPicker from '../ImageUploadPicker';
import ColorInput from './ColorInput';
import NavigationSection from './NavigationSection';
import { NAV_RESET_PATHS } from '../../../lib/navStyle';

const HEADING_FONT_GROUPS = {
  'Editorial & Classic Serif': [
    { label: 'Fraunces (Field Notes Editorial)', value: 'Fraunces' },
    { label: 'Playfair Display (Luxury Editorial)', value: 'Playfair Display' },
    { label: 'Cinzel (Cinematic Classical)', value: 'Cinzel' },
    { label: 'Cormorant Garamond (Graceful Serif)', value: 'Cormorant Garamond' },
    { label: 'Prata (Modern Didone)', value: 'Prata' },
  ],
  'Tech & Modern Display': [
    { label: 'Space Grotesk (Recommended)', value: 'Space Grotesk' },
    { label: 'Orbitron (Cyber / Futuristic)', value: 'Orbitron' },
    { label: 'Plus Jakarta Sans (Crisp Modern)', value: 'Plus Jakarta Sans' },
    { label: 'Outfit (Clean Geometric)', value: 'Outfit' },
    { label: 'Nunito (Friendly Humanist)', value: 'Nunito' },
    { label: 'Quicksand (Rounded Aero)', value: 'Quicksand' },
    { label: 'Bricolage Grotesque (Expressive)', value: 'Bricolage Grotesque' },
    { label: 'Syne (Avant-Garde / Bold)', value: 'Syne' },
    { label: 'Unbounded (Wide Neo-Tech)', value: 'Unbounded' },
    { label: 'Cabinet Grotesk (Industrial)', value: 'Cabinet Grotesk' },
    { label: 'Clash Display (High-Contrast)', value: 'Clash Display' },
    { label: 'Montserrat (Classic Display)', value: 'Montserrat' },
    { label: 'Poppins (Rounded Modern)', value: 'Poppins' },
    { label: 'VT323 (Retro Pixel)', value: 'VT323' },
  ],
  'Clean & Functional': [
    { label: 'Inter (Neutral Swiss)', value: 'Inter' },
    { label: 'DM Sans (Friendly Geometric)', value: 'DM Sans' },
    { label: 'Manrope (Precision UI)', value: 'Manrope' },
    { label: 'Work Sans (Architectural)', value: 'Work Sans' },
    { label: 'Bebas Neue (Bold Condensed)', value: 'Bebas Neue' },
  ],
};

const BODY_FONT_GROUPS = {
  'Modern Sans-Serif': [
    { label: 'DM Sans (Field Notes UI)', value: 'DM Sans' },
    { label: 'Plus Jakarta Sans (Recommended)', value: 'Plus Jakarta Sans' },
    { label: 'Inter (Standard UI)', value: 'Inter' },
    { label: 'Manrope (Engineered UI)', value: 'Manrope' },
    { label: 'Work Sans (Clear Technical)', value: 'Work Sans' },
    { label: 'Roboto (Versatile Tech)', value: 'Roboto' },
    { label: 'Open Sans (Accessible Neutral)', value: 'Open Sans' },
    { label: 'Outfit (Minimalist)', value: 'Outfit' },
    { label: 'Nunito (Friendly Aero)', value: 'Nunito' },
    { label: 'Quicksand (Soft Rounded)', value: 'Quicksand' },
    { label: 'Poppins (Friendly Geometric)', value: 'Poppins' },
    { label: 'Raleway (Refined Sans)', value: 'Raleway' },
  ],
  'Literary & Editorial Serif': [
    { label: 'Fraunces (Field Notes Warm Serif)', value: 'Fraunces' },
    { label: 'Crimson Text (Warm Literary)', value: 'Crimson Text' },
    { label: 'Lora (Contemporary Book Serif)', value: 'Lora' },
    { label: 'Merriweather (High Legibility)', value: 'Merriweather' },
    { label: 'EB Garamond (Classical Book)', value: 'EB Garamond' },
  ],
};

const MONO_FONT_OPTIONS = [
  { label: 'DM Mono (Field Notes Mono)', value: 'DM Mono' },
  { label: 'JetBrains Mono (Recommended)', value: 'JetBrains Mono' },
  { label: 'Fira Code (Programmer Ligatures)', value: 'Fira Code' },
  { label: 'IBM Plex Mono (Industrial Tech)', value: 'IBM Plex Mono' },
  { label: 'Space Mono (Retro Geometric)', value: 'Space Mono' },
  { label: 'Source Code Pro (Classic Clean)', value: 'Source Code Pro' },
  { label: 'Inconsolata (Humanist Mono)', value: 'Inconsolata' },
  { label: 'Roboto Mono (Structured Tech)', value: 'Roboto Mono' },
];

const SERIF_FONT_OPTIONS = [
  { label: 'Fraunces (Field Notes Warm Serif)', value: 'Fraunces' },
  { label: 'Crimson Text (Warm Literary - Default)', value: 'Crimson Text' },
  { label: 'Lora (Contemporary Book Serif)', value: 'Lora' },
  { label: 'Playfair Display (Luxury Editorial)', value: 'Playfair Display' },
  { label: 'EB Garamond (Classical Book Serif)', value: 'EB Garamond' },
  { label: 'Cormorant Garamond (Graceful Elegant)', value: 'Cormorant Garamond' },
  { label: 'Merriweather (Screen-Optimized)', value: 'Merriweather' },
  { label: 'Prata (Modern Didone)', value: 'Prata' },
  { label: 'Cinzel (Cinematic Classical)', value: 'Cinzel' },
  { label: 'Bodoni Moda (High Fashion Serif)', value: 'Bodoni Moda' },
  { label: 'Newsreader (Literary Review)', value: 'Newsreader' },
  { label: 'Source Serif 4 (Clean Text Serif)', value: 'Source Serif 4' },
];

const CURATED_PAIRINGS = [
  {
    name: 'Field Notes Editorial',
    tag: 'New Default',
    heading: 'Fraunces',
    body: 'DM Sans',
    mono: 'DM Mono',
    serif: 'Fraunces',
    desc: 'Tactile paper, literary Fraunces serif headings, and clean DM Sans typography.',
  },
  {
    name: 'Technical Obsidian',
    tag: 'Dark Glass',
    heading: 'Space Grotesk',
    body: 'Plus Jakarta Sans',
    mono: 'JetBrains Mono',
    serif: 'Crimson Text',
    desc: 'Engineering precision with crisp geometric balance.',
  },
  {
    name: 'Cyberpunk Terminal',
    tag: 'Sci-Fi',
    heading: 'Orbitron',
    body: 'JetBrains Mono',
    mono: 'Fira Code',
    serif: 'Cinzel',
    desc: 'High-contrast futuristic heads with developer mono body.',
  },
  {
    name: 'Editorial Journal',
    tag: 'Serif',
    heading: 'Playfair Display',
    body: 'Lora',
    mono: 'JetBrains Mono',
    serif: 'Playfair Display',
    desc: 'Warm literary personality for storytelling and writing.',
  },
  {
    name: 'Clean Architectural',
    tag: 'Minimal',
    heading: 'Outfit',
    body: 'DM Sans',
    mono: 'IBM Plex Mono',
    serif: 'Source Serif 4',
    desc: 'Ultra-clean Scandinavian minimalist interface style.',
  },
  {
    name: 'Neo-Grotesque Studio',
    tag: 'Expressive',
    heading: 'Syne',
    body: 'Manrope',
    mono: 'Space Mono',
    serif: 'Bodoni Moda',
    desc: 'Avant-garde bold typography for creative portfolios.',
  },
  {
    name: 'Humanist Aero',
    tag: 'Glossy',
    heading: 'Outfit',
    body: 'Nunito',
    mono: 'DM Mono',
    serif: 'Lora',
    desc: 'Airy humanist sans-serif balance tailored for sunlit glass and Frutiger Aero themes.',
  },
  {
    name: 'Y2K Cyber Chrome',
    tag: 'Y2K',
    heading: 'Orbitron',
    body: 'Plus Jakarta Sans',
    mono: 'Space Mono',
    serif: 'Crimson Text',
    desc: 'Millennium techno geometric display headings paired with crisp modern UI copy.',
  },
  {
    name: 'Classic Developer',
    tag: 'Standard',
    heading: 'Space Grotesk',
    body: 'Inter',
    mono: 'JetBrains Mono',
    serif: 'Crimson Text',
    desc: 'Focused technical clarity for software engineers.',
  },
];

const CURATED_PALETTES = [
  {
    name: 'Field Notes Editorial',
    tag: 'Paper',
    bg: '#f5efdf',
    heading: '#252320',
    text: '#252320',
    textMuted: '#746e63',
    card: '#fffaf0',
    cardBorder: '#d7ccb8',
    cardHeading: '#252320',
    cardText: '#252320',
    cardTextMuted: '#746e63',
    accent: '#e96d52',
    accentSec: '#f4cf62',
    btnBg: '#252320',
    btnText: '#fffaf0',
  },
  {
    name: 'Technical Obsidian',
    tag: 'Dark',
    bg: '#090a0f',
    heading: '#ffffff',
    text: '#e6edf3',
    textMuted: '#8b949e',
    card: '#12151e',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    cardHeading: '#ffffff',
    cardText: '#e6edf3',
    cardTextMuted: '#8b949e',
    accent: '#00f0aa',
    accentSec: '#f59e0b',
    btnBg: '#00f0aa',
    btnText: '#090a0f',
  },
  {
    name: 'Clean Studio Light',
    tag: 'Light',
    bg: '#f8fafc',
    heading: '#0f172a',
    text: '#334155',
    textMuted: '#64748b',
    card: '#ffffff',
    cardBorder: 'rgba(15, 23, 42, 0.08)',
    cardHeading: '#0f172a',
    cardText: '#334155',
    cardTextMuted: '#64748b',
    accent: '#059669',
    accentSec: '#d97706',
    btnBg: '#0f172a',
    btnText: '#ffffff',
  },
  {
    name: 'Warm Paper Editorial',
    tag: 'Paper',
    bg: '#fdfcf7',
    heading: '#1c1917',
    text: '#44403c',
    textMuted: '#78716c',
    card: '#ffffff',
    cardBorder: 'rgba(28, 25, 23, 0.1)',
    cardHeading: '#1c1917',
    cardText: '#44403c',
    cardTextMuted: '#78716c',
    accent: '#d97706',
    accentSec: '#b45309',
    btnBg: '#1c1917',
    btnText: '#fdfcf7',
  },
  {
    name: 'Cyberpunk Neon',
    tag: 'Neon',
    bg: '#050508',
    heading: '#ffea00',
    text: '#e0e7ff',
    textMuted: '#818cf8',
    card: '#0d0d18',
    cardBorder: 'rgba(255, 234, 0, 0.2)',
    cardHeading: '#ffea00',
    cardText: '#e0e7ff',
    cardTextMuted: '#818cf8',
    accent: '#ffea00',
    accentSec: '#ff0055',
    btnBg: '#ffea00',
    btnText: '#050508',
  },
  {
    name: 'Nordic Frost',
    tag: 'Clean',
    bg: '#f1f5f9',
    heading: '#090d16',
    text: '#334155',
    textMuted: '#64748b',
    card: '#ffffff',
    cardBorder: 'rgba(9, 13, 22, 0.08)',
    cardHeading: '#090d16',
    cardText: '#334155',
    cardTextMuted: '#64748b',
    accent: '#0369a1',
    accentSec: '#0ea5e9',
    btnBg: '#0369a1',
    btnText: '#ffffff',
  },
  {
    name: 'Midnight Violet',
    tag: 'Creative',
    bg: '#0a0714',
    heading: '#f5f3ff',
    text: '#ddd6fe',
    textMuted: '#8b5cf6',
    card: '#130d24',
    cardBorder: 'rgba(167, 139, 250, 0.15)',
    cardHeading: '#f5f3ff',
    cardText: '#ddd6fe',
    cardTextMuted: '#8b5cf6',
    accent: '#a78bfa',
    accentSec: '#38bdf8',
    btnBg: '#a78bfa',
    btnText: '#0a0714',
  },
  {
    name: 'Aurora Soft',
    tag: 'Soft Light',
    bg: '#eef0f8',
    heading: '#221f2d',
    text: '#2f2b3a',
    textMuted: '#6f6a80',
    card: '#ffffff',
    cardBorder: 'transparent',
    cardHeading: '#221f2d',
    cardText: '#2f2b3a',
    cardTextMuted: '#6f6a80',
    accent: '#f472b6',
    accentSec: '#38bdf8',
    btnBg: '#221f2d',
    btnText: '#ffffff',
  },
  {
    name: 'Skyline Aero',
    tag: 'Aero Glass',
    bg: '#d9f4ff',
    heading: '#0c324a',
    text: '#1e4a66',
    textMuted: '#4b738c',
    card: 'rgba(255, 255, 255, 0.56)',
    cardBorder: 'rgba(255, 255, 255, 0.82)',
    cardHeading: '#0c324a',
    cardText: '#1e4a66',
    cardTextMuted: '#4b738c',
    accent: '#0ea5e9',
    accentSec: '#22c55e',
    btnBg: '#0ea5e9',
    btnText: '#ffffff',
  },
  {
    name: 'Chrome Y2K',
    tag: 'Y2K Silver',
    bg: '#d9e2ec',
    heading: '#0d1526',
    text: '#1d2b44',
    textMuted: '#4f627e',
    card: 'rgba(241, 246, 252, 0.78)',
    cardBorder: '#9ab0cc',
    cardHeading: '#0d1526',
    cardText: '#1d2b44',
    cardTextMuted: '#4f627e',
    accent: '#2563eb',
    accentSec: '#ec4899',
    btnBg: '#2563eb',
    btnText: '#ffffff',
  },
  {
    name: 'Press Mono',
    tag: 'Typographic',
    bg: '#f2f2f0',
    heading: '#17171a',
    text: '#17171a',
    textMuted: '#6b6b70',
    card: 'transparent',
    cardBorder: '#d6d6d2',
    cardHeading: '#17171a',
    cardText: '#17171a',
    cardTextMuted: '#6b6b70',
    accent: '#2b4bff',
    accentSec: '#17171a',
    btnBg: '#17171a',
    btnText: '#f2f2f0',
  },
];

const DESIGN_PRESETS = [
  {
    id: 'field-notes',
    name: 'Field Notes Editorial',
    tag: 'Editorial',
    badge: 'New Default',
    desc: 'Tactile warm paper, deep ink, rich serif Fraunces typography, and offset frame shadows.',
    preview: {
      bg: '#f5efdf',
      card: '#fffaf0',
      border: '#d7ccb8',
      accent: '#e96d52',
      text: '#252320',
      shadow: '3px 4px 0 rgba(37, 35, 32, 0.22)',
    },
    theme: {
      'global.designStyle': 'field-notes',
      'global.fontFamily': "'DM Sans', sans-serif",
      'global.headingFont': "'Fraunces', serif",
      'global.monoFont': "'DM Mono', monospace",
      'global.serifFont': "'Fraunces', Georgia, serif",
      'global.backgroundColor': '#f5efdf',
      'global.headingColor': '#252320',
      'global.textColor': '#252320',
      'global.textColorMuted': '#746e63',
      'global.cardBackground': '#fffaf0',
      'global.cardBorder': '#d7ccb8',
      'global.cardHeadingColor': '#252320',
      'global.cardTextColor': '#252320',
      'global.cardTextMuted': '#746e63',
      'global.accentColor': '#e96d52',
      'global.accentColorSecondary': '#f4cf62',
      'global.buttonBackground': '#252320',
      'global.buttonTextColor': '#fffaf0',
      'global.borderRadius': 14,
      'global.cardBorderWidth': 2,
      'global.cardBorderStyle': 'solid',
      'global.cardBoxShadow': '4px 5px 0 rgba(37, 35, 32, 0.22)',
      'global.cardShadow': '4px 5px 0 rgba(37, 35, 32, 0.22)',
      'global.cardShadowHover': '6px 7px 0 rgba(37, 35, 32, 0.32)',
      'global.blockGap': 32,
      'global.blockPadding': 20,
      'global.blockDividerStyle': 'solid',
      'global.blockDividerColor': '#d7ccb8',
      'global.headingFontWeight': 600,
      'global.pillStyle': 'editorial-bordered',
      'global.buttonStyle': 'editorial-tactile',
      'global.iconStyle': 'bordered-box',
      'global.glassBlur': 0,
    },
  },
  {
    id: 'frutiger-aero',
    name: 'Skyline Aero',
    tag: 'Frutiger Aero',
    badge: 'New',
    desc: 'Sunlit sky-to-meadow glass, floating bokeh bubbles, aqua gel buttons, and crisp white specular bevels.',
    preview: {
      bg: 'linear-gradient(135deg, #9be2ff 0%, #ddf6ff 52%, #b9f5d0 100%)',
      card: 'rgba(255, 255, 255, 0.72)',
      border: '#ffffff',
      accent: '#0ea5e9',
      text: '#0c324a',
      shadow: '0 8px 20px rgba(14, 116, 178, 0.16)',
    },
    theme: {
      'global.designStyle': 'frutiger-aero',
      'global.fontFamily': "'Nunito', system-ui, sans-serif",
      'global.headingFont': "'Outfit', sans-serif",
      'global.monoFont': "'DM Mono', monospace",
      'global.serifFont': "'Lora', Georgia, serif",
      'global.backgroundColor': '#d9f4ff',
      'global.backgroundGradient': 'linear-gradient(180deg, #9be2ff 0%, #ddf6ff 48%, #d7fae6 100%)',
      'global.ambientEffect': 'aero-bubbles',
      'global.cardSurface': 'aero-gloss',
      'global.headingEffect': 'aero-emboss',
      'global.headingColor': '#0c324a',
      'global.textColor': '#1e4a66',
      'global.textColorMuted': '#4b738c',
      'global.cardBackground': 'rgba(255, 255, 255, 0.56)',
      'global.cardBorder': 'rgba(255, 255, 255, 0.82)',
      'global.cardHeadingColor': '#0c324a',
      'global.cardTextColor': '#1e4a66',
      'global.cardTextMuted': '#4b738c',
      'global.accentColor': '#0ea5e9',
      'global.accentColorSecondary': '#22c55e',
      'global.buttonBackground': '#0ea5e9',
      'global.buttonTextColor': '#ffffff',
      'global.borderRadius': 20,
      'global.cardBorderWidth': 1,
      'global.cardBorderStyle': 'solid',
      'global.cardBoxShadow': '0 12px 30px rgba(14, 116, 178, 0.16)',
      'global.cardShadow': '0 12px 30px rgba(14, 116, 178, 0.16)',
      'global.cardShadowHover': '0 16px 36px rgba(14, 165, 233, 0.24)',
      'global.blockGap': 32,
      'global.blockPadding': 20,
      'global.blockDividerStyle': 'solid',
      'global.blockDividerColor': 'rgba(255, 255, 255, 0.72)',
      'global.headingFontWeight': 600,
      'global.pillStyle': 'aqua-gloss',
      'global.buttonStyle': 'aero-gel',
      'global.iconStyle': 'aqua-orb',
      'global.glassBlur': 16,
    },
  },
  {
    id: 'press-mono',
    name: 'Press Mono',
    tag: 'Typographic',
    desc: 'Monospace wire, hairline rules, transparent cards, and one electric accent.',
    preview: {
      bg: '#f2f2f0',
      card: 'transparent',
      border: '#d6d6d2',
      accent: '#2b4bff',
      text: '#17171a',
      shadow: 'none',
    },
    theme: {
      'global.designStyle': 'press-mono',
      'global.fontFamily': "'DM Mono', ui-monospace, monospace",
      'global.headingFont': "'DM Mono', ui-monospace, monospace",
      'global.monoFont': "'DM Mono', ui-monospace, monospace",
      'global.serifFont': "'Fraunces', Georgia, serif",
      'global.backgroundColor': '#f2f2f0',
      'global.headingColor': '#17171a',
      'global.textColor': '#17171a',
      'global.textColorMuted': '#6b6b70',
      'global.cardBackground': 'transparent',
      'global.cardBorder': '#d6d6d2',
      'global.cardHeadingColor': '#17171a',
      'global.cardTextColor': '#17171a',
      'global.cardTextMuted': '#6b6b70',
      'global.accentColor': '#2b4bff',
      'global.accentColorSecondary': '#17171a',
      'global.buttonBackground': '#17171a',
      'global.buttonTextColor': '#f2f2f0',
      'global.borderRadius': 2,
      'global.cardBorderWidth': 1,
      'global.cardBorderStyle': 'solid',
      'global.cardBoxShadow': 'none',
      'global.cardShadow': 'none',
      'global.cardShadowHover': 'none',
      'global.blockGap': 44,
      'global.blockPadding': 20,
      'global.blockDividerStyle': 'solid',
      'global.blockDividerColor': '#17171a',
      'global.headingFontWeight': 500,
      'global.pillStyle': 'rule-tag',
      'global.buttonStyle': 'press-outline',
      'global.iconStyle': 'none',
      'global.glassBlur': 0,
    },
  },
  {
    id: 'y2k-chrome',
    name: 'Chrome Y2K',
    tag: 'Y2K Metallic',
    badge: 'New',
    desc: 'Brushed liquid titanium, cyber sparkles, iridescent chrome gradients, metallic bevels, and millennium techno type.',
    preview: {
      bg: 'linear-gradient(135deg, #e7eef6 0%, #c6d4e5 52%, #e8d5f5 100%)',
      card: 'rgba(241, 246, 252, 0.85)',
      border: '#9ab0cc',
      accent: '#2563eb',
      text: '#0d1526',
      shadow: '0 8px 20px rgba(13, 21, 38, 0.14)',
    },
    theme: {
      'global.designStyle': 'y2k-chrome',
      'global.fontFamily': "'Plus Jakarta Sans', system-ui, sans-serif",
      'global.headingFont': "'Orbitron', sans-serif",
      'global.monoFont': "'Space Mono', monospace",
      'global.serifFont': "'Crimson Text', Georgia, serif",
      'global.backgroundColor': '#d9e2ec',
      'global.backgroundGradient': 'linear-gradient(145deg, #e7eef6 0%, #c6d4e5 44%, #dde4f6 76%, #e8d5f5 100%)',
      'global.ambientEffect': 'y2k-chrome',
      'global.cardSurface': 'metallic-sheen',
      'global.headingEffect': 'gradient-accent',
      'global.headingColor': '#0d1526',
      'global.textColor': '#1d2b44',
      'global.textColorMuted': '#4f627e',
      'global.cardBackground': 'rgba(241, 246, 252, 0.78)',
      'global.cardBorder': '#9ab0cc',
      'global.cardHeadingColor': '#0d1526',
      'global.cardTextColor': '#1d2b44',
      'global.cardTextMuted': '#4f627e',
      'global.accentColor': '#2563eb',
      'global.accentColorSecondary': '#ec4899',
      'global.buttonBackground': '#2563eb',
      'global.buttonTextColor': '#ffffff',
      'global.borderRadius': 14,
      'global.cardBorderWidth': 1.5,
      'global.cardBorderStyle': 'solid',
      'global.cardBoxShadow': '0 10px 24px rgba(13, 21, 38, 0.14)',
      'global.cardShadow': '0 10px 24px rgba(13, 21, 38, 0.14)',
      'global.cardShadowHover': '0 14px 30px rgba(37, 99, 235, 0.22)',
      'global.blockGap': 32,
      'global.blockPadding': 20,
      'global.blockDividerStyle': 'solid',
      'global.blockDividerColor': '#9ab0cc',
      'global.headingFontWeight': 700,
      'global.pillStyle': 'chrome-tag',
      'global.buttonStyle': 'y2k-chrome',
      'global.iconStyle': 'chrome-badge',
      'global.glassBlur': 10,
    },
  },
  {
    id: 'aurora-soft',
    name: 'Aurora Soft',
    tag: 'Soft Light',
    desc: 'Borderless cloud cards, diffuse depth, generous curves, and a cool lilac canvas.',
    preview: {
      bg: '#eef0f8',
      card: '#ffffff',
      border: 'transparent',
      accent: '#f472b6',
      text: '#2f2b3a',
      shadow: '0 14px 30px rgba(47, 43, 58, 0.12)',
    },
    theme: {
      'global.designStyle': 'aurora-soft',
      'global.fontFamily': "'Outfit', system-ui, sans-serif",
      'global.headingFont': "'Outfit', system-ui, sans-serif",
      'global.monoFont': "'DM Mono', monospace",
      'global.serifFont': "'Fraunces', Georgia, serif",
      'global.backgroundColor': '#eef0f8',
      'global.headingColor': '#221f2d',
      'global.textColor': '#2f2b3a',
      'global.textColorMuted': '#6f6a80',
      'global.cardBackground': '#ffffff',
      'global.cardBorder': 'transparent',
      'global.cardHeadingColor': '#221f2d',
      'global.cardTextColor': '#2f2b3a',
      'global.cardTextMuted': '#6f6a80',
      'global.accentColor': '#f472b6',
      'global.accentColorSecondary': '#38bdf8',
      'global.buttonBackground': '#221f2d',
      'global.buttonTextColor': '#ffffff',
      'global.borderRadius': 24,
      'global.cardBorderWidth': 0,
      'global.cardBorderStyle': 'none',
      'global.cardBoxShadow': '0 14px 30px rgba(47, 43, 58, 0.12)',
      'global.cardShadow': '0 14px 30px rgba(47, 43, 58, 0.12)',
      'global.cardShadowHover': '0 20px 44px rgba(47, 43, 58, 0.18)',
      'global.blockGap': 36,
      'global.blockPadding': 22,
      'global.blockDividerStyle': 'none',
      'global.blockDividerColor': 'transparent',
      'global.headingFontWeight': 600,
      'global.pillStyle': 'soft-cloud',
      'global.buttonStyle': 'soft-raised',
      'global.iconStyle': 'soft-tint',
      'global.glassBlur': 6,
    },
  },
  {
    id: 'obsidian',
    name: 'Technical Obsidian',
    tag: 'Classic Dark',
    desc: 'Deep space obsidian canvas, vibrant luminescence, glassmorphism, and monospace code accents.',
    preview: {
      bg: '#090a0f',
      card: '#12151e',
      border: 'rgba(255, 255, 255, 0.08)',
      accent: '#00f0aa',
      text: '#e6edf3',
      shadow: 'none',
    },
    theme: {
      'global.designStyle': 'obsidian',
      'global.fontFamily': "'Plus Jakarta Sans', system-ui, sans-serif",
      'global.headingFont': "'Space Grotesk', sans-serif",
      'global.monoFont': "'JetBrains Mono', monospace",
      'global.serifFont': "'Crimson Text', Georgia, serif",
      'global.backgroundColor': '#090a0f',
      'global.headingColor': '#ffffff',
      'global.textColor': '#e6edf3',
      'global.textColorMuted': '#8b949e',
      'global.cardBackground': 'rgba(18, 21, 30, 0.82)',
      'global.cardBorder': 'rgba(255, 255, 255, 0.08)',
      'global.cardHeadingColor': '#ffffff',
      'global.cardTextColor': '#e6edf3',
      'global.cardTextMuted': '#8b949e',
      'global.accentColor': '#00f0aa',
      'global.accentColorSecondary': '#f59e0b',
      'global.buttonBackground': '#00f0aa',
      'global.buttonTextColor': '#090a0f',
      'global.borderRadius': 10,
      'global.cardBorderWidth': 1,
      'global.cardBorderStyle': 'solid',
      'global.cardBoxShadow': 'none',
      'global.cardShadow': 'none',
      'global.cardShadowHover': '0 8px 24px rgba(0, 0, 0, 0.45)',
      'global.blockGap': 28,
      'global.blockPadding': 20,
      'global.blockDividerStyle': 'none',
      'global.blockDividerColor': 'rgba(255, 255, 255, 0.08)',
      'global.headingFontWeight': 700,
      'global.pillStyle': 'rounded-glow',
      'global.buttonStyle': 'flat-border',
      'global.iconStyle': 'glass-accent',
      'global.glassBlur': 12,
    },
  },
  {
    id: 'neo-brutalist',
    name: 'Neo-Brutalist',
    tag: 'High Contrast',
    desc: 'Raw solid borders, bold offset shadows, square corners, and punchy pop accents.',
    preview: {
      bg: '#fafafa',
      card: '#ffffff',
      border: '#000000',
      accent: '#ffdd00',
      text: '#111111',
      shadow: '4px 4px 0 #000000',
    },
    theme: {
      'global.designStyle': 'neo-brutalist',
      'global.fontFamily': "'Space Mono', monospace",
      'global.headingFont': "'Space Grotesk', sans-serif",
      'global.monoFont': "'Space Mono', monospace",
      'global.serifFont': "'Crimson Text', Georgia, serif",
      'global.backgroundColor': '#fafafa',
      'global.headingColor': '#000000',
      'global.textColor': '#111111',
      'global.textColorMuted': '#555555',
      'global.cardBackground': '#ffffff',
      'global.cardBorder': '#000000',
      'global.cardHeadingColor': '#000000',
      'global.cardTextColor': '#111111',
      'global.cardTextMuted': '#555555',
      'global.accentColor': '#ffdd00',
      'global.accentColorSecondary': '#ff3366',
      'global.buttonBackground': '#000000',
      'global.buttonTextColor': '#ffffff',
      'global.borderRadius': 0,
      'global.cardBorderWidth': 3,
      'global.cardBorderStyle': 'solid',
      'global.cardBoxShadow': '5px 5px 0 #000000',
      'global.cardShadow': '5px 5px 0 #000000',
      'global.cardShadowHover': '7px 7px 0 #000000',
      'global.blockGap': 32,
      'global.blockPadding': 20,
      'global.blockDividerStyle': 'solid',
      'global.blockDividerColor': '#000000',
      'global.headingFontWeight': 800,
      'global.pillStyle': 'editorial-bordered',
      'global.buttonStyle': 'neo-brutalist',
      'global.iconStyle': 'bordered-box',
      'global.glassBlur': 0,
    },
  },
  {
    id: 'midnight-violet',
    name: 'Midnight Violet',
    tag: 'Creative',
    desc: 'Deep violet nightscape, luminous neon lilac accents, and atmospheric glass glow.',
    preview: {
      bg: '#0a0714',
      card: '#130d24',
      border: 'rgba(167, 139, 250, 0.15)',
      accent: '#a78bfa',
      text: '#ddd6fe',
      shadow: 'none',
    },
    theme: {
      'global.designStyle': 'midnight-violet',
      'global.fontFamily': "'Plus Jakarta Sans', system-ui, sans-serif",
      'global.headingFont': "'Syne', sans-serif",
      'global.monoFont': "'JetBrains Mono', monospace",
      'global.serifFont': "'Bodoni Moda', Georgia, serif",
      'global.backgroundColor': '#0a0714',
      'global.headingColor': '#f5f3ff',
      'global.textColor': '#ddd6fe',
      'global.textColorMuted': '#8b5cf6',
      'global.cardBackground': '#130d24',
      'global.cardBorder': 'rgba(167, 139, 250, 0.15)',
      'global.cardHeadingColor': '#f5f3ff',
      'global.cardTextColor': '#ddd6fe',
      'global.cardTextMuted': '#8b5cf6',
      'global.accentColor': '#a78bfa',
      'global.accentColorSecondary': '#38bdf8',
      'global.buttonBackground': '#a78bfa',
      'global.buttonTextColor': '#0a0714',
      'global.borderRadius': 14,
      'global.cardBorderWidth': 1,
      'global.cardBorderStyle': 'solid',
      'global.cardBoxShadow': 'none',
      'global.cardShadow': 'none',
      'global.cardShadowHover': '0 8px 30px rgba(0, 0, 0, 0.55), 0 0 20px rgba(167, 139, 250, 0.2)',
      'global.blockGap': 28,
      'global.blockPadding': 20,
      'global.blockDividerStyle': 'none',
      'global.blockDividerColor': 'rgba(167, 139, 250, 0.15)',
      'global.headingFontWeight': 700,
      'global.pillStyle': 'rounded-glow',
      'global.buttonStyle': 'rounded-glow',
      'global.iconStyle': 'glass-accent',
      'global.glassBlur': 16,
    },
  },
];

const SHADOW_OPTIONS = [
  { label: 'None (Classic Glass)', value: 'none' },
  { label: 'Subtle Soft (0 2px 8px rgba(0,0,0,0.08))', value: '0 2px 8px rgba(0,0,0,0.08)' },
  { label: 'Editorial Small (3px 4px 0)', value: '3px 4px 0 #252320' },
  { label: 'Editorial Medium (4px 5px 0)', value: '4px 5px 0 #252320' },
  { label: 'Editorial Heavy (6px 7px 0)', value: '6px 7px 0 #252320' },
  { label: 'Brutalist Solid (5px 5px 0 #000000)', value: '5px 5px 0 #000000' },
];

const BORDER_STYLE_OPTIONS = [
  { label: 'Solid', value: 'solid' },
  { label: 'Dashed', value: 'dashed' },
  { label: 'Dotted', value: 'dotted' },
  { label: 'None', value: 'none' },
];

const DIVIDER_STYLE_OPTIONS = [
  { label: 'None (No Divider)', value: 'none' },
  { label: 'Solid Line', value: 'solid' },
  { label: 'Dashed Line', value: 'dashed' },
  { label: 'Dotted Line', value: 'dotted' },
];

const PILL_STYLE_OPTIONS = [
  { label: 'Rounded Glow (Classic Obsidian)', value: 'rounded-glow' },
  { label: 'Editorial Bordered (Field Notes)', value: 'editorial-bordered' },
  { label: 'Flat Minimal (Clean)', value: 'flat-minimal' },
  { label: 'Soft Cloud (Aurora Soft)', value: 'soft-cloud' },
  { label: 'Rule Tag (Press Mono)', value: 'rule-tag' },
  { label: 'Aqua Gloss (Frutiger Aero)', value: 'aqua-gloss' },
  { label: 'Chrome Capsule (Y2K)', value: 'chrome-tag' },
];

const BUTTON_STYLE_OPTIONS = [
  { label: 'Tactile 2px Border + Shadow (Field Notes)', value: 'editorial-tactile' },
  { label: 'Classic Border (Obsidian / Minimal)', value: 'flat-border' },
  { label: 'Rounded Glow Pill', value: 'rounded-glow' },
  { label: 'Raw Heavy Border (Neo-Brutalist)', value: 'neo-brutalist' },
  { label: 'Soft Raised (Aurora Soft)', value: 'soft-raised' },
  { label: 'Press Outline (Press Mono)', value: 'press-outline' },
  { label: 'Aero Gel Gloss (Frutiger Aero)', value: 'aero-gel' },
  { label: 'Liquid Chrome (Y2K)', value: 'y2k-chrome' },
];

const ICON_STYLE_OPTIONS = [
  { label: 'Glass Accent (Classic Obsidian)', value: 'glass-accent' },
  { label: 'Bordered Box (Field Notes)', value: 'bordered-box' },
  { label: 'Soft Tint (Aurora Soft)', value: 'soft-tint' },
  { label: 'Aqua Orb (Frutiger Aero)', value: 'aqua-orb' },
  { label: 'Chrome Medallion (Y2K)', value: 'chrome-badge' },
  { label: 'Hidden / None', value: 'none' },
];

const CARD_SURFACE_OPTIONS = [
  { label: 'Default (Preset Surface)', value: 'default' },
  { label: 'Aero Gloss (Frosted Bevel)', value: 'aero-gloss' },
  { label: 'Classic 3D Bevel (Retro OS)', value: 'bevel-3d' },
  { label: 'Metallic Sheen (Y2K Chrome)', value: 'metallic-sheen' },
  { label: 'Tactile Paper (Editorial)', value: 'paper-grain' },
];

const HEADING_EFFECT_OPTIONS = [
  { label: 'None (Solid Color)', value: 'none' },
  { label: 'Aero Emboss (Soft Highlight)', value: 'aero-emboss' },
  { label: 'Accent Gradient Text', value: 'gradient-accent' },
  { label: 'Neon Glow', value: 'neon-glow' },
  { label: 'Hard Offset Shadow', value: 'pixel-shadow' },
];

const AMBIENT_EFFECT_OPTIONS = [
  { id: 'none', label: 'None', hint: 'Clean backdrop' },
  { id: 'aero-bubbles', label: 'Aero Bubbles', hint: 'Sunlit glass & bokeh' },
  { id: 'y2k-chrome', label: 'Y2K Sparkles', hint: 'Chrome stars & orbits' },
  { id: 'aurora-mesh', label: 'Aurora Mesh', hint: 'Soft glowing blobs' },
  { id: 'retro-grid', label: 'Retro Grid', hint: 'Horizon & scanlines' },
  { id: 'paper-grain', label: 'Paper Grain', hint: 'Fine print texture' },
  { id: 'starfield', label: 'Starfield', hint: 'Subtle night sky' },
  { id: 'dot-matrix', label: 'Dot Matrix', hint: 'Micro dot pattern' },
];

const GRADIENT_PRESETS = [
  { name: 'None', value: null, swatch: 'transparent' },
  {
    name: 'Skyline Aero',
    value: 'linear-gradient(180deg, #9be2ff 0%, #ddf6ff 48%, #d7fae6 100%)',
    swatch: 'linear-gradient(135deg, #9be2ff 0%, #d7fae6 100%)',
  },
  {
    name: 'Liquid Chrome',
    value: 'linear-gradient(145deg, #e7eef6 0%, #c6d4e5 44%, #dde4f6 76%, #e8d5f5 100%)',
    swatch: 'linear-gradient(135deg, #e7eef6 0%, #b9cae0 52%, #e8d5f5 100%)',
  },
  {
    name: 'Meadow Dew',
    value: 'linear-gradient(160deg, #a7f3d0 0%, #e0f7ff 52%, #bae6fd 100%)',
    swatch: 'linear-gradient(135deg, #a7f3d0 0%, #bae6fd 100%)',
  },
  {
    name: 'Aurora Lilac',
    value: 'linear-gradient(155deg, #e0e7ff 0%, #f5d0fe 52%, #e0f2fe 100%)',
    swatch: 'linear-gradient(135deg, #e0e7ff 0%, #f5d0fe 100%)',
  },
  {
    name: 'Sunset Vapor',
    value: 'linear-gradient(180deg, #1e1b4b 0%, #4c1d95 48%, #be185d 100%)',
    swatch: 'linear-gradient(135deg, #1e1b4b 0%, #be185d 100%)',
  },
  {
    name: 'Deep Ocean',
    value: 'linear-gradient(180deg, #061826 0%, #0b3954 55%, #087e8b 100%)',
    swatch: 'linear-gradient(135deg, #061826 0%, #087e8b 100%)',
  },
  {
    name: 'Obsidian Dusk',
    value: 'radial-gradient(circle at 50% 0%, #1b2236 0%, #090a0f 72%)',
    swatch: 'radial-gradient(circle at 30% 30%, #27324d 0%, #090a0f 100%)',
  },
];

const HEADING_WEIGHT_OPTIONS = [
  { label: '400 - Regular', value: '400' },
  { label: '500 - Medium', value: '500' },
  { label: '600 - Semi-Bold (Editorial)', value: '600' },
  { label: '700 - Bold (Standard)', value: '700' },
  { label: '800 - Extra Bold', value: '800' },
  { label: '900 - Black', value: '900' },
];

const BG_POSITION_OPTIONS = [
  { label: 'Center', value: 'center' },
  { label: 'Top', value: 'top' },
  { label: 'Bottom', value: 'bottom' },
  { label: 'Left', value: 'left' },
  { label: 'Right', value: 'right' },
];

const TAB_IMAGE_MODES = [
  { id: 'inherit', label: 'Follow Global' },
  { id: 'custom', label: 'Custom Image' },
  { id: 'none', label: 'No Image' },
];

function SliderInput({ label, value, onChange, min, max, step, unit }) {
  return (
    <div className="editor-control">
      <label>
        {label}
        <span className="editor-value">{value}{unit || ''}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step || 1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="editor-slider"
      />
    </div>
  );
}

function GroupedSelectInput({ label, value, onChange, groups }) {
  return (
    <div className="editor-control">
      <label>{label}</label>
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="editor-select"
      >
        {Object.entries(groups).map(([groupName, options]) => (
          <optgroup key={groupName} label={groupName}>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

function SimpleSelectInput({ label, value, onChange, options }) {
  return (
    <div className="editor-control">
      <label>{label}</label>
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="editor-select"
      >
        {options.map((opt) => (
          <option key={opt.value || opt} value={opt.value || opt}>
            {opt.label || opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function ThemePanel({ tabs = [], activeTabId, onSelectTab, initialSection, scrollToField }) {
  const { updateTheme, getNestedValue } = useTheme();
  const [section, setSection] = useState(initialSection || 'style');
  const [selectedBgTabId, setSelectedBgTabId] = useState(activeTabId || null);

  useEffect(() => {
    if (activeTabId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- keeps background editor synced with the active tab on canvas
      setSelectedBgTabId(activeTabId);
    }
  }, [activeTabId]);

  // Deep-link: when initialSection changes from the search palette, switch section
  // and scroll to the target field after a short delay for render.
  useEffect(() => {
    if (initialSection) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- follows a deep link from the search palette
      setSection(initialSection);
    }
  }, [initialSection]);

  useEffect(() => {
    if (!scrollToField) return;
    const timer = setTimeout(() => {
      const el = document.querySelector(`[data-theme-field="${scrollToField}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.style.outline = '2px solid var(--fn-editor-coral)';
        el.style.outlineOffset = '4px';
        el.style.borderRadius = '8px';
        setTimeout(() => {
          el.style.outline = '';
          el.style.outlineOffset = '';
        }, 2000);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [scrollToField, section]);

  const sections = [
    { id: 'style', label: 'Preset' },
    { id: 'typography', label: 'Typography' },
    { id: 'colors', label: 'Colors' },
    { id: 'layout', label: 'Layout' },
    { id: 'navigation', label: 'Navigation' },
    { id: 'backgrounds', label: 'Backgrounds' },
  ];

  const currentHeadingFont = (getNestedValue('global.headingFont') || 'Space Grotesk')
    ?.split(',')[0]
    ?.trim()
    ?.replace(/['"]/g, '');

  const currentBodyFont = (getNestedValue('global.fontFamily') || 'Plus Jakarta Sans')
    ?.split(',')[0]
    ?.trim()
    ?.replace(/['"]/g, '');

  const currentMonoFont = (getNestedValue('global.monoFont') || 'JetBrains Mono')
    ?.split(',')[0]
    ?.trim()
    ?.replace(/['"]/g, '');

  const currentSerifFont = (getNestedValue('global.serifFont') || getNestedValue('global.journalFont') || 'Crimson Text')
    ?.split(',')[0]
    ?.trim()
    ?.replace(/['"]/g, '');

  const applyPairing = (pairing) => {
    updateTheme('global.headingFont', `'${pairing.heading}', sans-serif`);
    updateTheme('global.fontFamily', `'${pairing.body}', sans-serif`);
    updateTheme('global.monoFont', `'${pairing.mono}', monospace`);
    if (pairing.serif) {
      updateTheme('global.serifFont', `'${pairing.serif}', Georgia, serif`);
    }
  };

  const applyPalette = (p) => {
    // Clear any leftover preset gradient so dark/light palette switches keep crisp contrast
    updateTheme('global.backgroundGradient', null);
    updateTheme('global.backgroundColor', p.bg);
    updateTheme('global.headingColor', p.heading);
    updateTheme('global.textColor', p.text);
    updateTheme('global.textColorMuted', p.textMuted);
    updateTheme('global.cardBackground', p.card);
    updateTheme('global.cardBorder', p.cardBorder);
    updateTheme('global.cardHeadingColor', p.cardHeading || p.heading);
    updateTheme('global.cardTextColor', p.cardText || p.text);
    updateTheme('global.cardTextMuted', p.cardTextMuted || p.textMuted);
    updateTheme('global.accentColor', p.accent);
    updateTheme('global.accentColorSecondary', p.accentSec);
    updateTheme('global.buttonBackground', p.btnBg);
    updateTheme('global.buttonTextColor', p.btnText);
    // Most recent change wins: a new palette makes the nav follow it again
    NAV_RESET_PATHS.forEach((path) => updateTheme(path, null));
  };

  const applyDesignPreset = (preset) => {
    // Reset opt-in visual engine layers so switching back to any classic preset stays crisp and clean
    updateTheme('global.backgroundGradient', null);
    updateTheme('global.ambientEffect', 'none');
    updateTheme('global.cardSurface', 'default');
    updateTheme('global.headingEffect', 'none');

    Object.entries(preset.theme).forEach(([path, val]) => {
      updateTheme(path, val);
    });
    // Most recent change wins: a new preset makes the nav follow it again
    NAV_RESET_PATHS.forEach((path) => updateTheme(path, null));
  };

  const displayTabs = tabs && tabs.length > 0 ? tabs : [{ id: 'tab-main', label: 'Portfolio' }];

  // Values for live previews
  const liveCanvasBg = getNestedValue('global.backgroundColor') || '#090a0f';
  const liveHeadingColor = getNestedValue('global.headingColor') || (getNestedValue('global.textColor') === '#e6edf3' ? '#ffffff' : getNestedValue('global.textColor')) || '#ffffff';
  const liveCanvasTextColor = getNestedValue('global.textColor') || '#e6edf3';
  const liveCardBg = getNestedValue('global.cardBackground') || '#12151e';
  const liveCardBorder = getNestedValue('global.cardBorder') || 'rgba(255, 255, 255, 0.08)';
  const liveCardHeadingColor = getNestedValue('global.cardHeadingColor') || liveHeadingColor;
  const liveCardTextColor = getNestedValue('global.cardTextColor') || liveCanvasTextColor;
  const liveAccentColor = getNestedValue('global.accentColor') || '#00f0aa';
  const liveBtnBg = getNestedValue('global.buttonBackground') || liveAccentColor;
  const liveBtnText = getNestedValue('global.buttonTextColor') || '#090a0f';
  const liveRadius = getNestedValue('global.borderRadius') ?? 10;
  const liveGlassBlur = getNestedValue('global.glassBlur') ?? 12;
  const liveSpeed = getNestedValue('global.animationSpeed') ?? 1;
  const currentDesignStyle = getNestedValue('global.designStyle') || (liveCanvasBg === '#f5efdf' ? 'field-notes' : 'obsidian');
  const isLightOrPaper = liveCanvasBg === '#f5efdf' || liveCanvasBg === '#fffaf0' || liveCanvasBg === '#fafafa' || liveCanvasBg === '#ffffff' || liveCanvasBg === '#f8fafc' || currentDesignStyle === 'field-notes' || currentDesignStyle === 'clean-light' || currentDesignStyle === 'neo-brutalist';


  const liveCardShadow = getNestedValue('global.cardBoxShadow') || getNestedValue('global.cardShadow') || 'none';
  const liveCardBorderWidth = getNestedValue('global.cardBorderWidth') ?? 1;
  const liveCardBorderStyle = getNestedValue('global.cardBorderStyle') || 'solid';
  const livePillStyle = getNestedValue('global.pillStyle') || (currentDesignStyle === 'field-notes' ? 'editorial-bordered' : 'rounded-glow');
  const liveButtonStyle = getNestedValue('global.buttonStyle') || (currentDesignStyle === 'field-notes' || isLightOrPaper ? 'editorial-tactile' : 'flat-border');
  const liveCardSurface = getNestedValue('global.cardSurface') || 'default';

  return (
    <div className="theme-panel">
      {/* Sub-tabs with fluid sliding pill */}
      <div className="theme-tabs">
        {sections.map((s) => {
          const isActive = section === s.id;
          return (
            <button
              key={s.id}
              type="button"
              className={`theme-tab ${isActive ? 'active' : ''}`}
              onClick={() => setSection(s.id)}
            >
              {isActive && (
                <motion.div
                  layoutId="themeActiveTabPill"
                  className="theme-tab-indicator"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 9999,
                    background: 'var(--fn-editor-coral)',
                    border: '2px solid var(--fn-editor-ink)',
                    boxShadow: 'var(--fn-editor-shadow-xs)',
                    zIndex: 1,
                  }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 2 }}>{s.label}</span>
            </button>
          );
        })}
      </div>

      <div className="theme-panel-content">
        {/* --- PRESET TAB (formerly style) --- */}
        {section === 'style' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Presets List */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <LayoutTemplate size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  1-Click Design Presets
                </span>
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--fn-editor-muted)', marginBottom: '14px', lineHeight: 1.4 }}>
                Switch complete aesthetic styling in one click. Colors, typography, borders, and shadows update together while preserving all your content.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {DESIGN_PRESETS.map((preset) => {
                  const isActive = currentDesignStyle === preset.id;

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyDesignPreset(preset)}
                      style={{
                        padding: '14px',
                        borderRadius: '10px',
                        background: isActive ? 'var(--fn-editor-paper-light)' : 'var(--fn-editor-paper-sunken)',
                        border: isActive ? '2px solid var(--fn-editor-ink)' : '2px solid var(--fn-editor-line)',
                        boxShadow: isActive ? 'var(--fn-editor-shadow-xs)' : 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.88rem', fontWeight: 700, color: isActive ? 'var(--fn-editor-coral)' : 'var(--fn-editor-ink)' }}>
                            {preset.name}
                          </span>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              background: isActive ? 'color-mix(in srgb, var(--fn-editor-coral) 20%, transparent)' : 'var(--fn-editor-paper)',
                              color: isActive ? 'var(--fn-editor-coral)' : 'var(--fn-editor-muted)',
                              border: '1px solid var(--fn-editor-line)',
                              fontWeight: 600,
                            }}
                          >
                            {preset.tag}
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                          {isActive && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.74rem', color: 'var(--fn-editor-coral)', fontWeight: 600 }}>
                              <Check size={13} /> Active
                            </div>
                          )}
                          {preset.badge && (
                            <span
                              style={{
                                fontSize: '0.6rem',
                                padding: '2px 7px',
                                borderRadius: '999px',
                                background: 'var(--fn-editor-coral)',
                                color: '#ffffff',
                                border: '1px solid var(--fn-editor-ink)',
                                fontWeight: 800,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                              }}
                            >
                              {preset.badge}
                            </span>
                          )}
                        </div>
                      </div>

                      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--fn-editor-muted)', lineHeight: 1.4 }}>
                        {preset.desc}
                      </p>

                      {/* Visual palette bar */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                        <div
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '4px',
                            background: preset.preview.bg,
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                          }}
                          title="Canvas Background"
                        />
                        <div
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '4px',
                            background: preset.preview.card,
                            border: `1px solid ${preset.preview.border}`,
                          }}
                          title="Card Background"
                        />
                        <div
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '4px',
                            background: preset.preview.accent,
                          }}
                          title="Accent Color"
                        />
                        <div
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '4px',
                            background: preset.preview.text,
                          }}
                          title="Text Color"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* --- TYPOGRAPHY TAB --- */}
        {section === 'typography' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* 1-Click Font Pairings */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Sparkles size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  Curated Font Pairings
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {CURATED_PAIRINGS.map((pairing) => {
                  const isSelected =
                    currentHeadingFont === pairing.heading &&
                    currentBodyFont === pairing.body;

                  return (
                    <button
                      key={pairing.name}
                      type="button"
                      onClick={() => applyPairing(pairing)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: isSelected ? 'var(--fn-editor-paper-light)' : 'var(--fn-editor-paper-sunken)',
                        border: isSelected ? '2px solid var(--fn-editor-ink)' : '2px solid var(--fn-editor-line)',
                        boxShadow: isSelected ? 'var(--fn-editor-shadow-xs)' : 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        transition: 'all 150ms ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: isSelected ? 'var(--fn-editor-coral)' : 'var(--fn-editor-ink)' }}>
                          {pairing.name}
                        </span>
                        {isSelected && <Check size={13} color="var(--fn-editor-coral)" />}
                      </div>
                      <span style={{ fontSize: '0.68rem', color: 'var(--fn-editor-muted)', lineHeight: '1.3' }}>
                        {pairing.heading} + {pairing.body}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: '0' }} />

            {/* Individual Font Selectors */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
                <Type size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  Custom Font Selection
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <GroupedSelectInput
                  label="Display & Heading Font"
                  value={currentHeadingFont}
                  onChange={(v) => updateTheme('global.headingFont', `'${v}', sans-serif`)}
                  groups={HEADING_FONT_GROUPS}
                />

                <SimpleSelectInput
                  label="Heading Font Weight"
                  value={String(getNestedValue('global.headingFontWeight') || 700)}
                  onChange={(v) => updateTheme('global.headingFontWeight', Number(v))}
                  options={HEADING_WEIGHT_OPTIONS}
                />

                <div data-theme-field="global.headingEffect">
                  <SimpleSelectInput
                    label="Heading Text Effect"
                    value={getNestedValue('global.headingEffect') || 'none'}
                    onChange={(v) => updateTheme('global.headingEffect', v)}
                    options={HEADING_EFFECT_OPTIONS}
                  />
                </div>

                <GroupedSelectInput
                  label="Body & Interface Font"
                  value={currentBodyFont}
                  onChange={(v) => updateTheme('global.fontFamily', `'${v}', sans-serif`)}
                  groups={BODY_FONT_GROUPS}
                />

                <SimpleSelectInput
                  label="Journal & Editorial Serif Font"
                  value={currentSerifFont}
                  onChange={(v) => updateTheme('global.serifFont', `'${v}', Georgia, serif`)}
                  options={SERIF_FONT_OPTIONS}
                />

                <SimpleSelectInput
                  label="Monospace / Code Font"
                  value={currentMonoFont}
                  onChange={(v) => updateTheme('global.monoFont', `'${v}', monospace`)}
                  options={MONO_FONT_OPTIONS}
                />

                <SliderInput
                  label="Base Font Size"
                  value={getNestedValue('global.baseFontSize') || 16}
                  onChange={(v) => updateTheme('global.baseFontSize', v)}
                  min={13}
                  max={20}
                  unit="px"
                />
              </div>
            </div>

            {/* Live Typography Preview Card */}
            <div
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: 'var(--fn-editor-paper-light)',
                border: '2px solid var(--fn-editor-line)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--fn-editor-muted)', letterSpacing: '0.05em' }}>
                Live Type Preview
              </span>

              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--fn-editor-muted)', display: 'block', marginBottom: '4px' }}>
                  Heading ({currentHeadingFont})
                </span>
                <h3
                  style={{
                    fontFamily: `'${currentHeadingFont}', sans-serif`,
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: 'var(--fn-editor-ink)',
                    margin: 0,
                    lineHeight: '1.25',
                  }}
                >
                  The Architecture of Digital Identity
                </h3>
              </div>

              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--fn-editor-muted)', display: 'block', marginBottom: '4px' }}>
                  Body Text ({currentBodyFont})
                </span>
                <p
                  style={{
                    fontFamily: `'${currentBodyFont}', sans-serif`,
                    fontSize: '0.86rem',
                    color: 'var(--fn-editor-ink)',
                    margin: 0,
                    lineHeight: '1.5',
                  }}
                >
                  Interfaces communicate through intentional typographic hierarchy, balanced contrast, and fluid motion.
                </p>
              </div>

              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--fn-editor-muted)', display: 'block', marginBottom: '4px' }}>
                  Journal & Literary ({currentSerifFont})
                </span>
                <p
                  style={{
                    fontFamily: `'${currentSerifFont}', Georgia, serif`,
                    fontSize: '0.96rem',
                    fontStyle: 'italic',
                    color: 'var(--fn-editor-muted)',
                    margin: 0,
                    lineHeight: '1.6',
                  }}
                >
                  "A quiet evening under the amber luminescence of the city, contemplating software as craft."
                </p>
              </div>

              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: '6px',
                  background: 'var(--fn-editor-paper-sunken)',
                  border: '1px solid var(--fn-editor-line)',
                  fontFamily: `'${currentMonoFont}', monospace`,
                  fontSize: '0.78rem',
                  color: 'var(--fn-editor-coral)',
                }}
              >
                const config = &#123; journalFont: '{currentSerifFont}', status: 'synced' &#125;;
              </div>
            </div>
          </div>
        )}

        {/* --- COLORS TAB --- */}
        {section === 'colors' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* 1-Click Curated Color Palettes */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Palette size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  1-Click Color Palettes
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {CURATED_PALETTES.map((pal) => (
                  <button
                    key={pal.name}
                    type="button"
                    onClick={() => applyPalette(pal)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'var(--fn-editor-paper-light)',
                      border: '2px solid var(--fn-editor-line)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      transition: 'border-color 150ms ease, transform 150ms ease, box-shadow 150ms ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                        {pal.name}
                      </span>
                      <span style={{ fontSize: '0.65rem', padding: '1px 5px', borderRadius: '4px', background: 'var(--fn-editor-paper)', color: 'var(--fn-editor-muted)', border: '1px solid var(--fn-editor-line)' }}>
                        {pal.tag}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                      <span style={{ width: '13px', height: '13px', borderRadius: '50%', background: pal.bg, border: '1px solid var(--fn-editor-line)' }} title="Canvas Bg" />
                      <span style={{ width: '13px', height: '13px', borderRadius: '50%', background: pal.card, border: '1px solid var(--fn-editor-line)' }} title="Card Bg" />
                      <span style={{ width: '13px', height: '13px', borderRadius: '50%', background: pal.heading, border: '1px solid var(--fn-editor-line)' }} title="Heading" />
                      <span style={{ width: '13px', height: '13px', borderRadius: '50%', background: pal.accent }} title="Accent" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

            {/* 1. Canvas & Block Headline Typography */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <Type size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  Canvas & Headline Typography
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <ColorInput
                  label="Block Headline Color (e.g. Tech Stack, Projects, Hero Name)"
                  value={getNestedValue('global.headingColor') || (getNestedValue('global.textColor') === '#e6edf3' ? '#ffffff' : getNestedValue('global.textColor')) || '#ffffff'}
                  onChange={(v) => updateTheme('global.headingColor', v)}
                />
                <ColorInput
                  label="Canvas Subtitle & Bio Color"
                  value={getNestedValue('global.textColor') || '#e6edf3'}
                  onChange={(v) => updateTheme('global.textColor', v)}
                />
                <ColorInput
                  label="Canvas Muted Text Color"
                  value={getNestedValue('global.textColorMuted') || '#8b949e'}
                  onChange={(v) => updateTheme('global.textColorMuted', v)}
                />
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

            {/* 2. Inside Cards & Surfaces Typography */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <Square size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  Inside Cards & Surface Typography
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <ColorInput
                  label="Card Surface Background"
                  value={getNestedValue('global.cardBackground') || '#12151e'}
                  onChange={(v) => updateTheme('global.cardBackground', v)}
                />
                <ColorInput
                  label="Card Border Color"
                  value={getNestedValue('global.cardBorder') || 'rgba(255, 255, 255, 0.08)'}
                  onChange={(v) => updateTheme('global.cardBorder', v)}
                />
                <ColorInput
                  label="Card Heading / Title Color (Titles inside cards)"
                  value={getNestedValue('global.cardHeadingColor') || getNestedValue('global.headingColor') || '#ffffff'}
                  onChange={(v) => updateTheme('global.cardHeadingColor', v)}
                />
                <ColorInput
                  label="Card Body / Description Color (Text inside cards)"
                  value={getNestedValue('global.cardTextColor') || getNestedValue('global.textColor') || '#e6edf3'}
                  onChange={(v) => updateTheme('global.cardTextColor', v)}
                />
                <ColorInput
                  label="Card Muted / Date Color (Tags & meta inside cards)"
                  value={getNestedValue('global.cardTextMuted') || getNestedValue('global.textColorMuted') || '#8b949e'}
                  onChange={(v) => updateTheme('global.cardTextMuted', v)}
                />
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

            {/* 3. Accents & Action Buttons */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <Sparkles size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  Accents & Action Buttons
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <ColorInput
                  label="Primary Accent (Links, Badges, Highlights)"
                  value={getNestedValue('global.accentColor') || '#00f0aa'}
                  onChange={(v) => updateTheme('global.accentColor', v)}
                />
                <ColorInput
                  label="Secondary Accent"
                  value={getNestedValue('global.accentColorSecondary') || '#f59e0b'}
                  onChange={(v) => updateTheme('global.accentColorSecondary', v)}
                />
                <ColorInput
                  label="Primary Button Background Color"
                  value={getNestedValue('global.buttonBackground') || getNestedValue('global.accentColor') || '#00f0aa'}
                  onChange={(v) => updateTheme('global.buttonBackground', v)}
                />
                <ColorInput
                  label="Primary Button Text Color"
                  value={getNestedValue('global.buttonTextColor') || '#090a0f'}
                  onChange={(v) => updateTheme('global.buttonTextColor', v)}
                />
              </div>
            </div>

            {/* Live Interactive Hierarchy Preview */}
            <div
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: liveCanvasBg,
                border: '2px solid var(--fn-editor-line)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--fn-editor-muted)', letterSpacing: '0.05em' }}>
                Live Canvas & Card Hierarchy Preview
              </span>

              {/* Block Headline */}
              <div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: liveHeadingColor, lineHeight: 1.2 }}>
                  Featured Projects
                </h3>
                <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: liveCanvasTextColor }}>
                  Subtitle on canvas outside card
                </p>
              </div>

              {/* Card Container */}
              <div
                style={{
                  padding: '14px',
                  borderRadius: `${liveRadius}px`,
                  background: liveCardBg,
                  border: `1px solid ${liveCardBorder}`,
                  backdropFilter: `blur(${liveGlassBlur}px)`,
                  WebkitBackdropFilter: `blur(${liveGlassBlur}px)`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: liveCardHeadingColor }}>
                  Card Title (Inside Card)
                </h4>

                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: '1.5', color: liveCardTextColor }}>
                  This is the text inside your card. It can have distinct contrast from your outer canvas headline.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    style={{
                      padding: '6px 14px',
                      borderRadius: `${liveRadius}px`,
                      background: liveBtnBg,
                      color: liveBtnText,
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      cursor: 'default',
                    }}
                  >
                    Action Button
                  </button>

                  <span
                    style={{
                      padding: '3px 8px',
                      borderRadius: '9999px',
                      background: `color-mix(in srgb, ${liveAccentColor} 15%, transparent)`,
                      color: liveAccentColor,
                      border: `1px solid color-mix(in srgb, ${liveAccentColor} 30%, transparent)`,
                      fontSize: '0.72rem',
                      fontWeight: 600,
                    }}
                  >
                    Accent Pill
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- LAYOUT TAB --- */}
        {section === 'layout' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Card Surface & Borders */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <Square size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  Card Surface & Borders
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div data-theme-field="global.cardSurface">
                  <SimpleSelectInput
                    label="Card Surface Material"
                    value={getNestedValue('global.cardSurface') || 'default'}
                    onChange={(v) => updateTheme('global.cardSurface', v)}
                    options={CARD_SURFACE_OPTIONS}
                  />
                </div>

                <SliderInput
                  label="Corner Border Radius"
                  value={getNestedValue('global.borderRadius') ?? 10}
                  onChange={(v) => updateTheme('global.borderRadius', v)}
                  min={0}
                  max={28}
                  unit="px"
                />

                <SliderInput
                  label="Card Border Width"
                  value={getNestedValue('global.cardBorderWidth') ?? 1}
                  onChange={(v) => updateTheme('global.cardBorderWidth', v)}
                  min={0}
                  max={4}
                  unit="px"
                />

                <SimpleSelectInput
                  label="Card Border Style"
                  value={getNestedValue('global.cardBorderStyle') || 'solid'}
                  onChange={(v) => updateTheme('global.cardBorderStyle', v)}
                  options={BORDER_STYLE_OPTIONS}
                />

                <SimpleSelectInput
                  label="Card Box Shadow"
                  value={
                    SHADOW_OPTIONS.some((o) => o.value === liveCardShadow)
                      ? liveCardShadow
                      : 'custom'
                  }
                  onChange={(v) => {
                    if (v !== 'custom') {
                      updateTheme('global.cardBoxShadow', v);
                      updateTheme('global.cardShadow', v);
                    }
                  }}
                  options={[
                    ...SHADOW_OPTIONS,
                    { label: 'Custom Shadow String', value: 'custom' },
                  ]}
                />

                {(!SHADOW_OPTIONS.some((o) => o.value === liveCardShadow) || liveCardShadow === 'custom') && (
                  <div className="editor-control">
                    <label style={{ color: 'var(--fn-editor-ink)' }}>Custom Box Shadow (CSS)</label>
                    <input
                      type="text"
                      value={liveCardShadow === 'custom' ? '' : liveCardShadow}
                      onChange={(e) => {
                        updateTheme('global.cardBoxShadow', e.target.value);
                        updateTheme('global.cardShadow', e.target.value);
                      }}
                      placeholder="4px 5px 0 #252320"
                      className="editor-text-input full-width"
                      style={{ color: 'var(--fn-editor-ink)', background: 'var(--fn-editor-paper-light)', border: '2px solid var(--fn-editor-line)' }}
                    />
                  </div>
                )}
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

            {/* Block Spacing & Layout Structure */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <Sliders size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  Block Spacing & Padding
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <SliderInput
                  label="Block Spacing (Gap Between Blocks)"
                  value={getNestedValue('global.blockGap') ?? 28}
                  onChange={(v) => updateTheme('global.blockGap', v)}
                  min={16}
                  max={56}
                  unit="px"
                />

                <SliderInput
                  label="Block Inner Padding"
                  value={getNestedValue('global.blockPadding') ?? 20}
                  onChange={(v) => updateTheme('global.blockPadding', v)}
                  min={12}
                  max={36}
                  unit="px"
                />

                <SimpleSelectInput
                  label="Block Header Divider"
                  value={getNestedValue('global.blockDividerStyle') || 'none'}
                  onChange={(v) => updateTheme('global.blockDividerStyle', v)}
                  options={DIVIDER_STYLE_OPTIONS}
                />

                {(getNestedValue('global.blockDividerStyle') && getNestedValue('global.blockDividerStyle') !== 'none') && (
                  <ColorInput
                    label="Block Header Divider Color"
                    value={getNestedValue('global.blockDividerColor') || liveCardBorder}
                    onChange={(v) => updateTheme('global.blockDividerColor', v)}
                  />
                )}
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

            {/* Badge & Icon Styling */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <Layers size={14} color="var(--fn-editor-coral)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                  Badges & Icon Elements
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <SimpleSelectInput
                  label="Pill & Badge Style"
                  value={getNestedValue('global.pillStyle') || (currentDesignStyle === 'field-notes' ? 'editorial-bordered' : 'rounded-glow')}
                  onChange={(v) => updateTheme('global.pillStyle', v)}
                  options={PILL_STYLE_OPTIONS}
                />

                <SimpleSelectInput
                  label="Button Style"
                  value={getNestedValue('global.buttonStyle') || (currentDesignStyle === 'field-notes' || isLightOrPaper ? 'editorial-tactile' : 'flat-border')}
                  onChange={(v) => updateTheme('global.buttonStyle', v)}
                  options={BUTTON_STYLE_OPTIONS}
                />

                <SimpleSelectInput
                  label="Block Header Icon Style"
                  value={getNestedValue('global.iconStyle') || (currentDesignStyle === 'field-notes' ? 'bordered-box' : 'glass-accent')}
                  onChange={(v) => updateTheme('global.iconStyle', v)}
                  options={ICON_STYLE_OPTIONS}
                />

                <SliderInput
                  label="Glass Blur Intensity"
                  value={getNestedValue('global.glassBlur') ?? 12}
                  onChange={(v) => updateTheme('global.glassBlur', v)}
                  min={0}
                  max={30}
                  unit="px"
                />

                <SliderInput
                  label="Animation Speed Multiplier"
                  value={getNestedValue('global.animationSpeed') ?? 1}
                  onChange={(v) => updateTheme('global.animationSpeed', v)}
                  min={0.5}
                  max={2}
                  step={0.1}
                  unit="x"
                />
              </div>
            </div>

            {/* Live Layout Preview Card */}
            <div
              style={{
                padding: '18px',
                borderRadius: `${liveRadius}px`,
                background: liveCardBg,
                backgroundImage:
                  liveCardSurface === 'aero-gloss'
                    ? 'linear-gradient(180deg, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.14) 45%, rgba(255,255,255,0) 47%)'
                    : liveCardSurface === 'metallic-sheen'
                      ? 'linear-gradient(135deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0.2) 55%, rgba(0,0,0,0.06) 100%)'
                      : undefined,
                border: `${liveCardBorderWidth}px ${liveCardBorderStyle} ${liveCardBorder}`,
                boxShadow:
                  liveCardSurface === 'aero-gloss'
                    ? `inset 0 1px 0 rgba(255,255,255,0.9), ${liveCardShadow === 'none' ? '0 10px 24px rgba(14, 116, 178, 0.15)' : liveCardShadow}`
                    : liveCardSurface === 'bevel-3d'
                      ? 'inset 2px 2px 0 rgba(255,255,255,0.85), inset -2px -2px 0 rgba(0,0,0,0.28), 3px 3px 0 rgba(0,0,0,0.2)'
                      : (liveCardShadow === 'none' ? undefined : liveCardShadow),
                backdropFilter: `blur(${liveGlassBlur}px)`,
                WebkitBackdropFilter: `blur(${liveGlassBlur}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: `all ${Math.round(220 / liveSpeed)}ms cubic-bezier(0.16, 1, 0.3, 1)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--fn-editor-muted)', letterSpacing: '0.05em' }}>
                  Live Surface Preview
                </span>
                <span style={{ fontSize: '0.68rem', color: 'var(--fn-editor-muted)' }}>
                  Border: {liveCardBorderWidth}px {liveCardBorderStyle}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div
                  style={{
                    padding: '8px 16px',
                    borderRadius: liveButtonStyle === 'neo-brutalist' ? '0' : (liveButtonStyle === 'rounded-glow' || liveButtonStyle === 'aero-gel' || liveButtonStyle === 'y2k-chrome') ? '9999px' : `${liveRadius}px`,
                    background:
                      liveButtonStyle === 'aero-gel'
                        ? `linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.14) 48%, rgba(0,0,0,0.05) 50%, rgba(255,255,255,0.16) 100%), ${liveBtnBg}`
                        : liveButtonStyle === 'y2k-chrome'
                          ? `linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 47%, rgba(0,0,0,0.12) 51%, rgba(255,255,255,0.2) 100%), linear-gradient(135deg, ${liveBtnBg}, #ec4899)`
                          : liveBtnBg,
                    color: liveBtnText,
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    border:
                      liveButtonStyle === 'editorial-tactile'
                        ? '2px solid #252320'
                        : liveButtonStyle === 'neo-brutalist'
                          ? '3px solid #000'
                          : liveButtonStyle === 'aero-gel'
                            ? '1px solid rgba(255,255,255,0.85)'
                            : liveButtonStyle === 'y2k-chrome'
                              ? '1.5px solid #0d1526'
                              : `${liveCardBorderWidth}px solid ${liveCardBorder}`,
                    boxShadow:
                      liveButtonStyle === 'editorial-tactile'
                        ? '3px 4px 0 #252320'
                        : liveButtonStyle === 'neo-brutalist'
                          ? '4px 4px 0 #000'
                          : (liveButtonStyle === 'aero-gel' || liveButtonStyle === 'y2k-chrome')
                            ? `inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 14px color-mix(in srgb, ${liveBtnBg} 38%, transparent)`
                            : (liveCardShadow === 'none' ? undefined : liveCardShadow),
                  }}
                >
                  Action Button
                </div>

                {livePillStyle === 'editorial-bordered' ? (
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '6px',
                      background: liveCardBg,
                      border: '1.5px solid #252320',
                      boxShadow: '1.5px 2px 0 #252320',
                      color: liveCardTextColor,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  >
                    Editorial Pill
                  </span>
                ) : livePillStyle === 'aqua-gloss' ? (
                  <span
                    style={{
                      padding: '4px 11px',
                      borderRadius: '999px',
                      background: `linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.14) 50%, transparent 52%), color-mix(in srgb, ${liveAccentColor} 22%, rgba(255,255,255,0.72))`,
                      border: '1px solid rgba(255,255,255,0.88)',
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.92), 0 3px 8px color-mix(in srgb, ${liveAccentColor} 25%, transparent)`,
                      color: liveCardHeadingColor,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  >
                    Aqua Gloss Pill
                  </span>
                ) : livePillStyle === 'chrome-tag' ? (
                  <span
                    style={{
                      padding: '4px 11px',
                      borderRadius: '999px',
                      background: 'linear-gradient(180deg, #ffffff 0%, #e4ecf6 48%, #c7d5e7 52%, #e9f1fa 100%)',
                      border: '1.5px solid #8ea6c4',
                      boxShadow: 'inset 0 1px 0 #ffffff, 0 2px 6px rgba(13, 21, 38, 0.14)',
                      color: '#0d1526',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                    }}
                  >
                    Chrome Capsule
                  </span>
                ) : livePillStyle === 'flat-minimal' ? (
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '4px',
                      background: 'rgba(255, 255, 255, 0.08)',
                      color: liveCardTextColor,
                      fontSize: '0.75rem',
                      fontWeight: 500,
                    }}
                  >
                    Minimal Pill
                  </span>
                ) : (
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      background: `color-mix(in srgb, ${liveAccentColor} 15%, transparent)`,
                      color: liveAccentColor,
                      border: `1px solid color-mix(in srgb, ${liveAccentColor} 30%, transparent)`,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  >
                    Glow Pill
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- BACKGROUNDS TAB (Global + Per-Tab Wallpapers) --- */}
        {section === 'backgrounds' && (() => {
          const activeBgTab =
            displayTabs.find((t) => t.id === selectedBgTabId)
            || displayTabs.find((t) => t.id === activeTabId)
            || displayTabs[0];
          const tabId = activeBgTab?.id;
          const tabPrefix = `tabs.${tabId}`;
          const rawTabImage = getNestedValue(`${tabPrefix}.backgroundImage`);
          const rawTabMode = getNestedValue(`${tabPrefix}.backgroundImageMode`);
          const tabImageMode =
            rawTabMode === 'none' || rawTabMode === 'custom' || rawTabMode === 'inherit'
              ? rawTabMode
              : rawTabImage === 'none'
                ? 'none'
                : rawTabImage
                  ? 'custom'
                  : 'inherit';
          const tabCustomImage = rawTabImage && rawTabImage !== 'none' ? rawTabImage : '';
          const tabAmbientOverride = getNestedValue(`${tabPrefix}.ambientEffect`);
          const tabHasAnyOverride = Boolean(
            getNestedValue(`${tabPrefix}.backgroundColor`)
            || getNestedValue(`${tabPrefix}.backgroundGradient`)
            || tabImageMode !== 'inherit'
            || (tabAmbientOverride && tabAmbientOverride !== 'inherit')
            || getNestedValue(`${tabPrefix}.backgroundPosition`)
            || getNestedValue(`${tabPrefix}.backgroundOverlayOpacity`) !== undefined
            || getNestedValue(`${tabPrefix}.backgroundOverlayColor`)
            || getNestedValue(`${tabPrefix}.backgroundBlur`) !== undefined
          );

          const hasTabOverride = (id) => {
            const p = `tabs.${id}`;
            const m = getNestedValue(`${p}.backgroundImageMode`);
            const img = getNestedValue(`${p}.backgroundImage`);
            const amb = getNestedValue(`${p}.ambientEffect`);
            return Boolean(
              getNestedValue(`${p}.backgroundColor`)
              || getNestedValue(`${p}.backgroundGradient`)
              || (m && m !== 'inherit')
              || (amb && amb !== 'inherit')
              || (img && img !== null)
            );
          };

          const handleSelectBgTab = (id) => {
            setSelectedBgTabId(id);
            onSelectTab?.(id);
          };

          const handleTabModeChange = (nextMode) => {
            updateTheme(`${tabPrefix}.backgroundImageMode`, nextMode);
            if (nextMode === 'none') {
              updateTheme(`${tabPrefix}.backgroundImage`, 'none');
            } else if (nextMode === 'inherit') {
              updateTheme(`${tabPrefix}.backgroundImage`, null);
              updateTheme(`${tabPrefix}.backgroundPosition`, null);
              updateTheme(`${tabPrefix}.backgroundOverlayOpacity`, null);
              updateTheme(`${tabPrefix}.backgroundOverlayColor`, null);
              updateTheme(`${tabPrefix}.backgroundBlur`, null);
            } else if (rawTabImage === 'none') {
              updateTheme(`${tabPrefix}.backgroundImage`, null);
            }
          };

          const resetTabBackground = () => {
            updateTheme(`${tabPrefix}.backgroundColor`, null);
            updateTheme(`${tabPrefix}.backgroundGradient`, null);
            updateTheme(`${tabPrefix}.backgroundImageMode`, 'inherit');
            updateTheme(`${tabPrefix}.backgroundImage`, null);
            updateTheme(`${tabPrefix}.ambientEffect`, 'inherit');
            updateTheme(`${tabPrefix}.backgroundPosition`, null);
            updateTheme(`${tabPrefix}.backgroundOverlayOpacity`, null);
            updateTheme(`${tabPrefix}.backgroundOverlayColor`, null);
            updateTheme(`${tabPrefix}.backgroundBlur`, null);
          };

          const currentAmbient = getNestedValue('global.ambientEffect') || 'none';
          const currentGlobalGradient = getNestedValue('global.backgroundGradient') || '';

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                  <Sparkles size={14} color="var(--fn-editor-coral)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                    Global Canvas Background
                  </span>
                </div>

                <ColorInput
                  label="Main Canvas Background"
                  value={getNestedValue('global.backgroundColor') || '#090a0f'}
                  onChange={(v) => updateTheme('global.backgroundColor', v)}
                />

                <div className="editor-control" style={{ marginTop: '10px' }}>
                  <label style={{ color: 'var(--fn-editor-ink)' }}>1-Click Gradient Swatches</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {GRADIENT_PRESETS.map((gp) => {
                      const active = (gp.value || '') === currentGlobalGradient;
                      return (
                        <button
                          key={gp.name}
                          type="button"
                          onClick={() => updateTheme('global.backgroundGradient', gp.value)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '5px 9px',
                            borderRadius: '999px',
                            background: 'var(--fn-editor-paper-light)',
                            border: active ? '2px solid var(--fn-editor-coral)' : '1.5px solid var(--fn-editor-line)',
                            color: 'var(--fn-editor-ink)',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          <span
                            style={{
                              width: '12px',
                              height: '12px',
                              borderRadius: '50%',
                              background: gp.value ? gp.swatch : 'repeating-linear-gradient(45deg, transparent 0 3px, var(--fn-editor-line) 3px 5px)',
                              border: '1px solid var(--fn-editor-line)',
                              flexShrink: 0,
                            }}
                          />
                          <span>{gp.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="editor-control" data-theme-field="global.backgroundGradient">
                  <label style={{ color: 'var(--fn-editor-ink)' }}>Canvas Gradient (CSS, Optional)</label>
                  <input
                    type="text"
                    value={currentGlobalGradient}
                    onChange={(e) => updateTheme('global.backgroundGradient', e.target.value || null)}
                    placeholder="linear-gradient(180deg, #9be2ff 0%, #ddf6ff 48%, #d7fae6 100%)"
                    className="editor-text-input full-width"
                    style={{ color: 'var(--fn-editor-ink)', background: 'var(--fn-editor-paper-light)', border: '2px solid var(--fn-editor-line)' }}
                  />
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

              {/* Canvas Atmosphere / Ambient Effect */}
              <div data-theme-field="global.ambientEffect">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  <Sparkles size={14} color="var(--fn-editor-coral)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                    Canvas Atmosphere
                  </span>
                </div>
                <p style={{ fontSize: '0.76rem', color: 'var(--fn-editor-muted)', marginBottom: '12px', lineHeight: '1.4' }}>
                  Layer pure-CSS atmospheric effects behind your cards without needing an uploaded wallpaper.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
                  {AMBIENT_EFFECT_OPTIONS.map((opt) => {
                    const active = currentAmbient === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateTheme('global.ambientEffect', opt.id)}
                        style={{
                          textAlign: 'left',
                          padding: '8px 10px',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          color: 'var(--fn-editor-ink)',
                          border: active ? '2px solid var(--fn-editor-coral)' : '1.5px solid var(--fn-editor-line)',
                          background: active ? 'color-mix(in srgb, var(--fn-editor-coral) 14%, var(--fn-editor-paper-light))' : 'var(--fn-editor-paper-light)',
                        }}
                      >
                        <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700 }}>{opt.label}</span>
                        <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--fn-editor-muted)' }}>{opt.hint}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

              {/* Global Background Image & Glass Overlay */}
              <div data-theme-field="global.backgroundImage">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                  <Image size={14} color="var(--fn-editor-coral)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                    Global Background Image
                  </span>
                </div>
                <p style={{ fontSize: '0.76rem', color: 'var(--fn-editor-muted)', marginBottom: '14px', lineHeight: '1.4' }}>
                  Default wallpaper shared across tabs unless a tab defines its own image or opts out below.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <ImageUploadPicker
                    label="Background Image"
                    value={getNestedValue('global.backgroundImage') || ''}
                    onChange={(url) => updateTheme('global.backgroundImage', url || null)}
                    cropRatio="16:9"
                  />

                  {getNestedValue('global.backgroundImage') && (
                    <>
                      <SimpleSelectInput
                        label="Image Focal Position"
                        value={getNestedValue('global.backgroundPosition') || 'center'}
                        onChange={(v) => updateTheme('global.backgroundPosition', v)}
                        options={BG_POSITION_OPTIONS}
                      />

                      <div data-theme-field="global.backgroundOverlayOpacity">
                        <SliderInput
                          label="Overlay Darkness"
                          value={Math.round((getNestedValue('global.backgroundOverlayOpacity') ?? 0.75) * 100)}
                          onChange={(v) => updateTheme('global.backgroundOverlayOpacity', v / 100)}
                          min={0}
                          max={100}
                          step={5}
                          unit="%"
                        />
                      </div>

                      <ColorInput
                        label="Overlay Color (defaults to canvas background)"
                        value={getNestedValue('global.backgroundOverlayColor') || getNestedValue('global.backgroundColor') || '#090a0f'}
                        onChange={(v) => updateTheme('global.backgroundOverlayColor', v)}
                      />

                      <SliderInput
                        label="Background Blur"
                        value={getNestedValue('global.backgroundBlur') ?? 0}
                        onChange={(v) => updateTheme('global.backgroundBlur', v)}
                        min={0}
                        max={20}
                        step={1}
                        unit="px"
                      />

                      <button
                        type="button"
                        onClick={() => {
                          updateTheme('global.backgroundImage', null);
                          updateTheme('global.backgroundPosition', 'center');
                          updateTheme('global.backgroundOverlayOpacity', 0.75);
                          updateTheme('global.backgroundOverlayColor', null);
                          updateTheme('global.backgroundBlur', 0);
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '7px 14px',
                          borderRadius: '6px',
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          color: '#ef4444',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          width: 'fit-content',
                        }}
                      >
                        <Trash2 size={13} /> Remove Global Image
                      </button>
                    </>
                  )}
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

              {/* Per-Tab Backgrounds */}
              <div data-theme-field="tabs.backgrounds">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  <Layers size={14} color="var(--fn-editor-coral)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                    Per-Tab Backgrounds ({displayTabs.length})
                  </span>
                </div>
                <p style={{ fontSize: '0.76rem', color: 'var(--fn-editor-muted)', marginBottom: '12px', lineHeight: '1.4' }}>
                  Give each tab its own wallpaper, overlay, blur, color, or gradient. Selecting a tab switches the live preview to that tab.
                </p>

                {/* Tab selector strip */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                  {displayTabs.map((tab) => {
                    const isSelected = tab.id === tabId;
                    const customized = hasTabOverride(tab.id);
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleSelectBgTab(tab.id)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '6px 11px',
                          borderRadius: '999px',
                          background: isSelected ? 'var(--fn-editor-coral)' : 'var(--fn-editor-paper-light)',
                          color: isSelected ? '#ffffff' : 'var(--fn-editor-ink)',
                          border: isSelected ? '2px solid var(--fn-editor-ink)' : '1.5px solid var(--fn-editor-line)',
                          boxShadow: isSelected ? 'var(--fn-editor-shadow-xs)' : 'none',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'all 140ms ease',
                        }}
                      >
                        <span>{tab.label || tab.id}</span>
                        {customized && (
                          <span
                            title="Has custom tab background"
                            style={{
                              width: '6px',
                              height: '6px',
                              borderRadius: '50%',
                              background: isSelected ? '#ffffff' : 'var(--fn-editor-coral)',
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected tab editor card */}
                {activeBgTab && (
                  <div
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      background: 'var(--fn-editor-paper-light)',
                      border: '2px solid var(--fn-editor-line)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                        {activeBgTab.label || activeBgTab.id}
                      </span>
                      {tabHasAnyOverride && (
                        <button
                          type="button"
                          onClick={resetTabBackground}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '4px 8px',
                            borderRadius: '6px',
                            background: 'var(--fn-editor-paper)',
                            border: '1px solid var(--fn-editor-line)',
                            color: 'var(--fn-editor-muted)',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          <RotateCcw size={11} /> Reset to global
                        </button>
                      )}
                    </div>

                    {/* Image mode segmented control */}
                    <div className="editor-control" style={{ marginBottom: 0 }}>
                      <label style={{ color: 'var(--fn-editor-ink)' }}>Tab Wallpaper Mode</label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                        {TAB_IMAGE_MODES.map((m) => {
                          const active = tabImageMode === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => handleTabModeChange(m.id)}
                              style={{
                                padding: '7px 6px',
                                borderRadius: '8px',
                                background: active ? 'var(--fn-editor-coral)' : 'var(--fn-editor-paper)',
                                color: active ? '#ffffff' : 'var(--fn-editor-ink)',
                                border: active ? '2px solid var(--fn-editor-ink)' : '1.5px solid var(--fn-editor-line)',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all 140ms ease',
                              }}
                            >
                              {m.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {tabImageMode === 'custom' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <ImageUploadPicker
                          label="Tab Background Image"
                          value={tabCustomImage}
                          onChange={(url) => {
                            updateTheme(`${tabPrefix}.backgroundImageMode`, 'custom');
                            updateTheme(`${tabPrefix}.backgroundImage`, url || null);
                          }}
                          cropRatio="16:9"
                        />

                        {tabCustomImage && (
                          <>
                            <SimpleSelectInput
                              label="Image Focal Position"
                              value={getNestedValue(`${tabPrefix}.backgroundPosition`) || getNestedValue('global.backgroundPosition') || 'center'}
                              onChange={(v) => updateTheme(`${tabPrefix}.backgroundPosition`, v)}
                              options={BG_POSITION_OPTIONS}
                            />

                            <SliderInput
                              label="Tab Overlay Darkness"
                              value={Math.round((getNestedValue(`${tabPrefix}.backgroundOverlayOpacity`) ?? getNestedValue('global.backgroundOverlayOpacity') ?? 0.75) * 100)}
                              onChange={(v) => updateTheme(`${tabPrefix}.backgroundOverlayOpacity`, v / 100)}
                              min={0}
                              max={100}
                              step={5}
                              unit="%"
                            />

                            <ColorInput
                              label="Tab Overlay Color"
                              value={
                                getNestedValue(`${tabPrefix}.backgroundOverlayColor`)
                                || getNestedValue(`${tabPrefix}.backgroundColor`)
                                || getNestedValue('global.backgroundOverlayColor')
                                || getNestedValue('global.backgroundColor')
                                || '#090a0f'
                              }
                              onChange={(v) => updateTheme(`${tabPrefix}.backgroundOverlayColor`, v)}
                            />

                            <SliderInput
                              label="Tab Background Blur"
                              value={getNestedValue(`${tabPrefix}.backgroundBlur`) ?? getNestedValue('global.backgroundBlur') ?? 0}
                              onChange={(v) => updateTheme(`${tabPrefix}.backgroundBlur`, v)}
                              min={0}
                              max={20}
                              step={1}
                              unit="px"
                            />
                          </>
                        )}
                      </div>
                    )}

                    {tabImageMode === 'none' && (
                      <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--fn-editor-muted)', lineHeight: 1.4 }}>
                        Global background image is hidden on this tab. Only the canvas color and gradient below apply.
                      </p>
                    )}

                    <ColorInput
                      label="Canvas Background Color (This Tab)"
                      value={getNestedValue(`${tabPrefix}.backgroundColor`) || getNestedValue('global.backgroundColor') || '#090a0f'}
                      onChange={(v) => updateTheme(`${tabPrefix}.backgroundColor`, v)}
                    />

                    <div className="editor-control" style={{ marginBottom: 0 }}>
                      <label style={{ color: 'var(--fn-editor-ink)' }}>Canvas Gradient (This Tab, Optional)</label>
                      <input
                        type="text"
                        value={getNestedValue(`${tabPrefix}.backgroundGradient`) || ''}
                        onChange={(e) => updateTheme(`${tabPrefix}.backgroundGradient`, e.target.value || null)}
                        placeholder="e.g. radial-gradient(circle at 50% 0%, #1a1e2e 0%, #090a0f 70%)"
                        className="editor-text-input full-width"
                        style={{ color: 'var(--fn-editor-ink)', background: 'var(--fn-editor-paper)', border: '2px solid var(--fn-editor-line)' }}
                      />
                    </div>

                    <SimpleSelectInput
                      label="Tab Atmosphere Override"
                      value={getNestedValue(`${tabPrefix}.ambientEffect`) || 'inherit'}
                      onChange={(v) => updateTheme(`${tabPrefix}.ambientEffect`, v)}
                      options={[
                        { label: 'Follow Global Atmosphere', value: 'inherit' },
                        ...AMBIENT_EFFECT_OPTIONS.map((o) => ({ label: o.label, value: o.id })),
                      ]}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* --- NAVIGATION TAB --- */}
        {section === 'navigation' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <NavigationSection />

            <hr style={{ border: 'none', borderTop: '1.5px solid var(--fn-editor-line)', margin: 0 }} />

            {/* Per-Tab Navigation Bar Colors */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Layers size={14} color="var(--fn-editor-coral)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                    Per-Tab Navigation Bar ({displayTabs.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSection('backgrounds')}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '6px',
                    background: 'var(--fn-editor-paper-light)',
                    border: '1px solid var(--fn-editor-line)',
                    color: 'var(--fn-editor-coral)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Tab wallpapers
                </button>
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--fn-editor-muted)', marginBottom: '14px', lineHeight: '1.4' }}>
                Override the navigation bar background color per tab, or leave blank to follow the global navigation bar.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {displayTabs.map((tab) => (
                  <div
                    key={tab.id}
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      background: 'var(--fn-editor-paper-light)',
                      border: '2px solid var(--fn-editor-line)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--fn-editor-ink)' }}>
                        {tab.label || tab.id}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--fn-editor-muted)', fontFamily: 'var(--font-mono)' }}>
                        #{tab.id}
                      </span>
                    </div>

                    <ColorInput
                      label="Navigation Bar Background (This Tab, Optional)"
                      value={getNestedValue(`tabs.${tab.id}.tabNavBackground`) || ''}
                      placeholder="Follows the navigation bar"
                      onChange={(v) => updateTheme(`tabs.${tab.id}.tabNavBackground`, v || null)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
