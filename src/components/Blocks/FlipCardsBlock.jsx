import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, RotateCcw, RotateCw, Sparkles } from 'lucide-react';
import OptimizedImage from '../OptimizedImage/OptimizedImage';
import { getIcon } from '../../lib/icons';

const RATIO_CLASS = {
  square: 'ratio-square',
  landscape: 'ratio-landscape',
  portrait: 'ratio-portrait',
};

export default function FlipCardsBlock({ data = {} }) {
  const {
    columns = 3,
    aspectRatio = 'landscape',
    showProgress = true,
    items = [],
  } = data;

  const [flippedMap, setFlippedMap] = useState({});
  const cardList = Array.isArray(items) ? items : [];

  if (cardList.length === 0) {
    return (
      <div className="flip-cards-empty">
        No flip cards added yet. Click Edit to add fun facts, Q&amp;A prompts, or Two Truths and a Lie.
      </div>
    );
  }

  const keys = cardList.map((item, idx) => item.id || `fc-${idx}`);
  const revealedCount = keys.filter((k) => Boolean(flippedMap[k])).length;
  const allRevealed = revealedCount === cardList.length;

  const toggleCard = (key) => {
    setFlippedMap((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleAll = () => {
    if (allRevealed) {
      setFlippedMap({});
    } else {
      const next = {};
      keys.forEach((k) => {
        next[k] = true;
      });
      setFlippedMap(next);
    }
  };

  const colClass = Number(columns) === 2 ? 'cols-2' : 'cols-3';
  const ratioClass = RATIO_CLASS[aspectRatio] || RATIO_CLASS.landscape;

  return (
    <div className="flip-cards-wrap">
      {showProgress && (
        <div className="flip-cards-toolbar">
          <span className="flip-cards-counter">
            <Eye size={13} />
            <span>{revealedCount} / {cardList.length} revealed</span>
          </span>

          <button
            type="button"
            className="flip-cards-action-btn"
            onClick={toggleAll}
          >
            {allRevealed ? <RotateCcw size={13} /> : <RotateCw size={13} />}
            <span>{allRevealed ? 'Reset all' : 'Reveal all'}</span>
          </button>
        </div>
      )}

      <div className={`flip-cards-grid ${colClass}`}>
        {cardList.map((item, idx) => {
          const cardKey = keys[idx];
          const isFlipped = Boolean(flippedMap[cardKey]);
          const FrontIcon = getIcon(item?.frontIcon) || Sparkles;

          return (
            <button
              key={cardKey}
              type="button"
              className={`flip-card-trigger ${ratioClass} ${isFlipped ? 'is-flipped' : ''}`}
              onClick={() => toggleCard(cardKey)}
              aria-pressed={isFlipped}
              aria-label={isFlipped ? `Flip back: ${item.frontLabel || item.frontText || 'card'}` : `Reveal: ${item.frontLabel || item.frontText || 'card'}`}
            >
              <motion.div
                className="flip-card-inner"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              >
                {/* Front Face */}
                <div className="flip-card-face flip-card-front">
                  {item.frontImage && (
                    <div className="flip-card-bg-photo" aria-hidden="true">
                      <OptimizedImage
                        src={item.frontImage}
                        alt=""
                        width={420}
                        height={300}
                      />
                    </div>
                  )}

                  <div className="flip-card-front-content">
                    <div className="flip-card-head">
                      <span className="flip-card-icon">
                        <FrontIcon size={15} />
                      </span>
                      {item.frontLabel && (
                        <span className="flip-card-eyebrow">{item.frontLabel}</span>
                      )}
                    </div>

                    <p className="flip-card-prompt">
                      {item.frontText || 'Tap to reveal'}
                    </p>

                    <span className="flip-card-cue">
                      <RotateCw size={12} />
                      <span>{item.frontHint || 'Tap to reveal'}</span>
                    </span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="flip-card-face flip-card-back">
                  {item.backImage && (
                    <div className="flip-card-bg-photo" aria-hidden="true">
                      <OptimizedImage
                        src={item.backImage}
                        alt=""
                        width={420}
                        height={300}
                      />
                    </div>
                  )}

                  <div className="flip-card-back-content">
                    <div className="flip-card-head">
                      {item.backBadge ? (
                        <span className="flip-card-badge">{item.backBadge}</span>
                      ) : (
                        <span className="flip-card-eyebrow">Revealed</span>
                      )}
                    </div>

                    <p className="flip-card-answer">
                      {item.backText || 'No hidden note set yet.'}
                    </p>

                    <span className="flip-card-cue">
                      <RotateCcw size={12} />
                      <span>Tap to flip back</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
