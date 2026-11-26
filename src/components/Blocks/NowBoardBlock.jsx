import { useState, useEffect } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  Moon,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import OptimizedImage from '../OptimizedImage/OptimizedImage';
import { getIcon } from '../../lib/icons';
import { safeUrl } from '../../lib/safeUrl';
import { formatClockForTimezone } from '../../lib/nowClock';

export default function NowBoardBlock({ data = {} }) {
  const {
    columns = 3,
    showClock = true,
    timezone = 'UTC',
    locationLabel = '',
    showVibe = true,
    vibeLabel = 'Current Energy',
    vibeStatus = 'In the zone',
    vibeLevel = 80,
    items = [],
  } = data;

  const [nowDate, setNowDate] = useState(() => new Date());

  useEffect(() => {
    if (!showClock) return undefined;
    const id = setInterval(() => setNowDate(new Date()), 30000);
    return () => clearInterval(id);
  }, [showClock]);

  const itemList = Array.isArray(items) ? items : [];
  const hasWidgets = Boolean(showClock || showVibe);

  if (!hasWidgets && itemList.length === 0) {
    return (
      <div className="now-board-empty">
        Nothing on your Now board yet. Click Edit to add what you are into right now.
      </div>
    );
  }

  const clock = showClock ? formatClockForTimezone(timezone, nowDate) : null;
  const clampedVibe = Math.max(0, Math.min(100, Number(vibeLevel) || 0));
  const colClass = Number(columns) === 2 ? 'cols-2' : 'cols-3';

  return (
    <div className="now-board-wrap">
      {hasWidgets && (
        <div className={`now-board-widgets ${showClock && showVibe ? 'has-two' : 'has-one'}`}>
          {showClock && clock && (
            <div className="now-widget-card now-clock-card">
              <div className="now-widget-head">
                <span className="now-widget-eyebrow">
                  <Clock size={13} />
                  <span>Local Time</span>
                </span>
                <span className={`now-day-pill ${clock.isDaytime ? 'is-day' : 'is-night'}`}>
                  {clock.isDaytime ? <Sun size={12} /> : <Moon size={12} />}
                  <span>{clock.dayLabel}</span>
                </span>
              </div>

              <div className="now-clock-readout">
                <span className="now-clock-time">{clock.time}</span>
                <span className="now-clock-period">{clock.period}</span>
              </div>

              <div className="now-clock-meta">
                <MapPin size={12} />
                <span>{locationLabel || clock.timezone}</span>
              </div>
            </div>
          )}

          {showVibe && (
            <div className="now-widget-card now-vibe-card">
              <div className="now-widget-head">
                <span className="now-widget-eyebrow">
                  <Zap size={13} />
                  <span>{vibeLabel || 'Current Energy'}</span>
                </span>
                <span className="now-vibe-pct">{clampedVibe}%</span>
              </div>

              <div className="now-vibe-status">
                {vibeStatus || 'Coasting along'}
              </div>

              <div
                className="now-vibe-track"
                role="progressbar"
                aria-valuenow={clampedVibe}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={vibeLabel || 'Current Energy'}
              >
                <div
                  className="now-vibe-fill"
                  style={{ width: `${clampedVibe}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {itemList.length > 0 && (
        <div className={`now-board-grid ${colClass}`}>
          {itemList.map((item, idx) => {
            const IconComp = getIcon(item?.icon) || Sparkles;
            const href = safeUrl(item?.url);
            const Wrapper = href ? 'a' : 'div';
            const wrapperProps = href
              ? { href, target: '_blank', rel: 'noopener noreferrer' }
              : {};

            return (
              <Wrapper
                key={item.id || `now-${idx}`}
                className={`now-tile-card ${item.highlight ? 'is-highlight' : ''} ${href ? 'is-link' : ''}`}
                {...wrapperProps}
              >
                <div className="now-tile-top">
                  <span className="now-tile-icon">
                    <IconComp size={15} />
                  </span>
                  <span className="now-tile-category">
                    {item.category || 'Currently'}
                  </span>
                  {href && (
                    <span className="now-tile-ext" aria-hidden="true">
                      <ExternalLink size={13} />
                    </span>
                  )}
                </div>

                <div className="now-tile-body">
                  {item.image && (
                    <div className="now-tile-thumb">
                      <OptimizedImage
                        src={item.image}
                        alt={item.value || item.category || 'Cover'}
                        width={96}
                        height={96}
                      />
                    </div>
                  )}
                  <div className="now-tile-copy">
                    <h3 className="now-tile-value">{item.value || 'Untitled'}</h3>
                    {item.detail && <p className="now-tile-detail">{item.detail}</p>}
                  </div>
                </div>
              </Wrapper>
            );
          })}
        </div>
      )}
    </div>
  );
}
