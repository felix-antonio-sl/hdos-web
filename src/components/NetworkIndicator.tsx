import { ConnectionQuality } from '../types';
import { getConnectionColor, getConnectionLabel } from '../hooks/useNetworkQuality';
import './NetworkIndicator.css';

interface NetworkIndicatorProps {
  quality: ConnectionQuality;
  latency: number;
  showDetails?: boolean;
  compact?: boolean;
}

export function NetworkIndicator({ quality, latency, showDetails = false, compact = false }: NetworkIndicatorProps) {
  const color = getConnectionColor(quality);
  const label = getConnectionLabel(quality);

  const bars = () => {
    switch (quality) {
      case 'excelente':
        return 4;
      case 'buena':
        return 3;
      case 'regular':
        return 2;
      case 'mala':
        return 1;
      default:
        return 0;
    }
  };

  return (
    <div className={`network-indicator ${compact ? 'compact' : ''}`}>
      <div className="network-bars">
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className="network-bar"
            style={{
              height: `${bar * 4 + 4}px`,
              backgroundColor: bar <= bars() ? color : 'var(--border)',
              opacity: bar <= bars() ? 1 : 0.3
            }}
          />
        ))}
      </div>
      {!compact && (
        <div className="network-info">
          <span className="network-label" style={{ color }}>{label}</span>
          {showDetails && (
            <span className="network-latency">{Math.round(latency)} ms</span>
          )}
        </div>
      )}
    </div>
  );
}