import { AnimatePresence, motion } from 'framer-motion';

function toCssUrl(src) {
  return `url("${String(src).replace(/["\\]/g, '\\$&')}")`;
}

/**
 * Custom background image with its overlay, shared by the profile canvas and
 * the editor preview so both render the same backdrop.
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
    </div>
  );
}
