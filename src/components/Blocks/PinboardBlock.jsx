import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pin, Quote, Sparkles, X, ZoomIn } from 'lucide-react';
import CanvasPortal from './CanvasPortal';
import OptimizedImage from '../OptimizedImage/OptimizedImage';
import { getIcon } from '../../lib/icons';

const AUTO_TILTS = [-3.1, 2.3, -1.7, 2.9, -2.4, 1.8, -2.8, 2.0];

function resolveTilt(item, index, layout) {
  if (layout === 'tidy') return 0;
  if (item?.tilt === 'straight') return 0;
  if (item?.tilt === 'left') return -3.2;
  if (item?.tilt === 'right') return 3.2;
  return AUTO_TILTS[index % AUTO_TILTS.length];
}

function Fastener({ type = 'tape' }) {
  if (!type || type === 'none') return null;
  if (type === 'pushpin') {
    return (
      <span className="pinboard-fastener pinboard-fastener-pushpin" aria-hidden="true">
        <Pin size={13} />
      </span>
    );
  }
  if (type === 'clip') {
    return <span className="pinboard-fastener pinboard-fastener-clip" aria-hidden="true" />;
  }
  return <span className="pinboard-fastener pinboard-fastener-tape" aria-hidden="true" />;
}

export default function PinboardBlock({ data = {}, isPreview = false }) {
  const {
    surface = 'dot-grid',
    layout = 'scattered',
    items = [],
  } = data;

  const [selectedItem, setSelectedItem] = useState(null);
  const pinList = Array.isArray(items) ? items : [];

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  if (pinList.length === 0) {
    return (
      <div className="pinboard-empty">
        No pinned items yet. Click Edit to add Polaroids, sticky notes, quotes, or stamps.
      </div>
    );
  }

  const openModal = (item) => {
    if (isPreview) return;
    if (item.kind === 'polaroid' || item.kind === 'note' || item.kind === 'quote') {
      setSelectedItem(item);
    }
  };

  return (
    <div className={`pinboard-canvas pinboard-surface-${surface} pinboard-layout-${layout}`}>
      <div className="pinboard-grid">
        {pinList.map((item, idx) => {
          const kind = item?.kind || 'note';
          const tint = item?.tint || 'paper';
          const fastener = item?.fastener ?? (kind === 'stamp' ? 'none' : 'tape');
          const angle = resolveTilt(item, idx, layout);
          const StampIcon = getIcon(item?.icon) || Sparkles;
          const isInspectable = !isPreview && kind !== 'stamp';

          return (
            <motion.article
              key={item.id || `pin-${idx}`}
              className={`pinboard-item pinboard-kind-${kind} pinboard-tint-${tint} ${isInspectable ? 'is-clickable' : ''}`}
              style={{ '--pin-tilt': `${angle}deg` }}
              whileHover={{
                y: -6,
                rotate: angle * 0.25,
                scale: 1.02,
                transition: { type: 'spring', stiffness: 340, damping: 22 },
              }}
              onClick={() => openModal(item)}
              onKeyDown={(e) => {
                if (isInspectable && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  openModal(item);
                }
              }}
              tabIndex={isInspectable ? 0 : undefined}
              role={isInspectable ? 'button' : undefined}
              aria-label={isInspectable ? `Inspect ${item.title || kind}` : undefined}
            >
              <Fastener type={fastener} />

              {kind === 'polaroid' && (
                <>
                  <div className="pinboard-polaroid-frame">
                    {item.image ? (
                      <OptimizedImage
                        src={item.image}
                        alt={item.title || 'Pinned photo'}
                        className="pinboard-polaroid-img"
                        width={420}
                        height={340}
                      />
                    ) : (
                      <div className="pinboard-polaroid-placeholder">
                        <Sparkles size={22} />
                        <span>Add photo</span>
                      </div>
                    )}
                    {isInspectable && item.image && (
                      <span className="pinboard-zoom-cue" aria-hidden="true">
                        <ZoomIn size={13} />
                      </span>
                    )}
                  </div>
                  {(item.title || item.body) && (
                    <div className="pinboard-polaroid-caption">
                      {item.title && <h3 className="pinboard-item-title">{item.title}</h3>}
                      {item.body && <p className="pinboard-item-body">{item.body}</p>}
                    </div>
                  )}
                </>
              )}

              {kind === 'note' && (
                <div className="pinboard-note-inner">
                  {item.title && <h3 className="pinboard-item-title">{item.title}</h3>}
                  {item.body && <p className="pinboard-item-body">{item.body}</p>}
                </div>
              )}

              {kind === 'quote' && (
                <div className="pinboard-quote-inner">
                  <span className="pinboard-quote-mark" aria-hidden="true">
                    <Quote size={18} />
                  </span>
                  <blockquote className="pinboard-quote-text">
                    {item.body || item.title || 'A favorite line worth pinning.'}
                  </blockquote>
                  {item.author && (
                    <cite className="pinboard-quote-author">{item.author}</cite>
                  )}
                </div>
              )}

              {kind === 'stamp' && (
                <div className="pinboard-stamp-inner">
                  <div className="pinboard-stamp-ring">
                    <StampIcon size={24} />
                  </div>
                  {item.title && <span className="pinboard-stamp-title">{item.title}</span>}
                  {item.body && <span className="pinboard-stamp-sub">{item.body}</span>}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <CanvasPortal>
            <motion.div
              className="pinboard-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                className={`pinboard-modal-card pinboard-tint-${selectedItem.tint || 'paper'}`}
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={selectedItem.title || 'Pinned item'}
              >
                <button
                  type="button"
                  className="pinboard-modal-close"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                {selectedItem.kind === 'polaroid' && selectedItem.image && (
                  <div className="pinboard-modal-photo">
                    <OptimizedImage
                      src={selectedItem.image}
                      alt={selectedItem.title || 'Pinned photo'}
                      width={800}
                      height={600}
                    />
                  </div>
                )}

                {selectedItem.kind === 'quote' && (
                  <div className="pinboard-modal-quote-icon" aria-hidden="true">
                    <Quote size={24} />
                  </div>
                )}

                {selectedItem.title && (
                  <h3 className="pinboard-modal-title">{selectedItem.title}</h3>
                )}

                {selectedItem.body && (
                  <p className={`pinboard-modal-body ${selectedItem.kind === 'quote' ? 'is-quote' : ''}`}>
                    {selectedItem.body}
                  </p>
                )}

                {selectedItem.kind === 'quote' && selectedItem.author && (
                  <cite className="pinboard-modal-author">{selectedItem.author}</cite>
                )}
              </motion.div>
            </motion.div>
          </CanvasPortal>
        )}
      </AnimatePresence>
    </div>
  );
}
