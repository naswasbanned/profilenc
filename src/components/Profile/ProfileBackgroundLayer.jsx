import { AnimatePresence, motion } from 'framer-motion';

function toCssUrl(src) {
  return `url("${String(src).replace(/["\\]/g, '\\$&')}")`;
}

const AERO_BUBBLES = [
  { id: 'b1', size: 150, left: '6%', top: '12%', delay: '0s', duration: '15s' },
  { id: 'b2', size: 92, left: '78%', top: '10%', delay: '-3s', duration: '13s' },
  { id: 'b3', size: 210, left: '84%', top: '54%', delay: '-6s', duration: '19s' },
  { id: 'b4', size: 68, left: '22%', top: '66%', delay: '-2s', duration: '12s' },
  { id: 'b5', size: 120, left: '52%', top: '26%', delay: '-8s', duration: '17s' },
  { id: 'b6', size: 54, left: '64%', top: '76%', delay: '-4s', duration: '11s' },
  { id: 'b7', size: 165, left: '-3%', top: '72%', delay: '-9s', duration: '18s' },
];

const Y2K_STARS = [
  { id: 's1', size: 46, left: '8%', top: '16%', delay: '0s' },
  { id: 's2', size: 28, left: '19%', top: '24%', delay: '-1.5s' },
  { id: 's3', size: 56, left: '85%', top: '14%', delay: '-0.8s' },
  { id: 's4', size: 24, left: '76%', top: '28%', delay: '-2.2s' },
  { id: 's5', size: 38, left: '90%', top: '68%', delay: '-1.2s' },
  { id: 's6', size: 30, left: '10%', top: '78%', delay: '-2.8s' },
];

function AmbientBackdrop({ effect }) {
  if (!effect || effect === 'none') return null;

  if (effect === 'aero-bubbles') {
    return (
      <div className="profile-ambient-layer ambient-aero-bubbles">
        <div className="ambient-aero-sun" />
        <div className="ambient-aero-meadow" />
        {AERO_BUBBLES.map((b) => (
          <span
            key={b.id}
            className="ambient-aero-bubble"
            style={{
              width: `${b.size}px`,
              height: `${b.size}px`,
              left: b.left,
              top: b.top,
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          />
        ))}
      </div>
    );
  }

  if (effect === 'y2k-chrome') {
    return (
      <div className="profile-ambient-layer ambient-y2k-chrome">
        <div className="ambient-y2k-grid" />
        <div className="ambient-y2k-prism" />
        <div className="ambient-y2k-orbit orbit-1" />
        <div className="ambient-y2k-orbit orbit-2" />
        {Y2K_STARS.map((s) => (
          <svg
            key={s.id}
            className="ambient-y2k-star"
            viewBox="0 0 64 64"
            style={{
              width: `${s.size}px`,
              height: `${s.size}px`,
              left: s.left,
              top: s.top,
              animationDelay: s.delay,
            }}
          >
            <path
              d="M32 2 C34 22 42 30 62 32 C42 34 34 42 32 62 C30 42 22 34 2 32 C22 30 30 22 32 2 Z"
              fill="currentColor"
            />
          </svg>
        ))}
      </div>
    );
  }

  if (effect === 'aurora-mesh') {
    return (
      <div className="profile-ambient-layer ambient-aurora-mesh">
        <span className="ambient-mesh-orb orb-1" />
        <span className="ambient-mesh-orb orb-2" />
        <span className="ambient-mesh-orb orb-3" />
      </div>
    );
  }

  if (effect === 'retro-grid') {
    return (
      <div className="profile-ambient-layer ambient-retro-grid">
        <div className="ambient-retro-horizon" />
        <div className="ambient-retro-scanlines" />
      </div>
    );
  }

  if (effect === 'paper-grain') {
    return <div className="profile-ambient-layer ambient-paper-grain" />;
  }

  if (effect === 'starfield') {
    return <div className="profile-ambient-layer ambient-starfield" />;
  }

  if (effect === 'dot-matrix') {
    return <div className="profile-ambient-layer ambient-dot-matrix" />;
  }

  return null;
}

/**
 * Custom background image, ambient backdrop effect, and overlay shared by the
 * profile canvas and the editor preview so both render the same backdrop.
 *
 * Uses AnimatePresence keyed on the image URL so switching tabs smoothly
 * crossfades between per-tab wallpapers (or fades out cleanly when a tab opts
 * out of a background image).
 * `background` is the result of `getCanvasBackground`.
 */
export default function ProfileBackgroundLayer({ background }) {
  const imageUrl = background?.backgroundImage || null;
  const blur = background?.backgroundBlur ?? 0;
  const position = background?.backgroundPosition || 'center';
  const ambientEffect = background?.ambientEffect || 'none';

  return (
    <div className="profile-bg-layer" aria-hidden="true">
      <AnimatePresence initial={false}>
        {imageUrl && (
          <motion.div
            key={imageUrl}
            className="profile-bg-slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <div
              className="profile-bg-image"
              style={{
                backgroundImage: toCssUrl(imageUrl),
                backgroundPosition: position,
                filter: blur > 0 ? `blur(${blur}px)` : undefined,
              }}
            />
            <div
              className="profile-bg-overlay"
              style={{
                backgroundColor: background.backgroundOverlayColor,
                opacity: background.backgroundOverlayOpacity,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AmbientBackdrop effect={ambientEffect} />
    </div>
  );
}
