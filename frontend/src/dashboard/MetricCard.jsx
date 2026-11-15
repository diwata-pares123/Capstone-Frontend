const MetricCard = ({ label, value, icon, iconType = 'svg', iconSrc, iconAlt = '', imageSize = '24px', iconColor }) => {
  const getIconFilter = (color) => {
    const colorMap = {
      blue:   'invert(58%) sepia(23%) saturate(800%) hue-rotate(174deg) brightness(103%) contrast(92%)',
      green:  'invert(39%) sepia(55%) saturate(450%) hue-rotate(95deg) brightness(90%) contrast(95%)',
      gold:   'invert(56%) sepia(39%) saturate(700%) hue-rotate(8deg) brightness(95%) contrast(90%)',
      gray:   'invert(50%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(85%) contrast(90%)',
      yellow: 'invert(75%) sepia(60%) saturate(600%) hue-rotate(5deg) brightness(98%) contrast(95%)',
      amber:  'invert(64%) sepia(84%) saturate(1200%) hue-rotate(0deg) brightness(101%) contrast(101%)',
      red:    'invert(28%) sepia(80%) saturate(2500%) hue-rotate(340deg) brightness(90%) contrast(95%)',
      purple: 'invert(35%) sepia(74%) saturate(1900%) hue-rotate(238deg) brightness(92%) contrast(93%)',
      indigo: 'invert(35%) sepia(74%) saturate(1900%) hue-rotate(238deg) brightness(92%) contrast(93%)',
    }
    return colorMap[color] || colorMap.gold
  }

  // iconColor can also be an exact hex (e.g. a page's own status colors)
  const isHex = typeof iconColor === 'string' && iconColor.startsWith('#')

  const getIconBg = (color) => {
    if (isHex) return `${color}1f`
    const colorMap = {
      blue:   'rgba(82, 150, 220, 0.16)',
      green:  'rgba(40, 167, 69, 0.13)',
      gold:   'rgba(201, 169, 110, 0.15)',
      gray:   'rgba(108, 117, 125, 0.13)',
      yellow: 'rgba(255, 193, 7, 0.15)',
      amber:  'rgba(239, 108, 0, 0.13)',
      red:    'rgba(198, 40, 40, 0.13)',
      purple: 'rgba(99, 60, 218, 0.14)',
      indigo: 'rgba(99, 60, 218, 0.14)',
      brown:  'rgba(121, 85, 72, 0.15)',
    }
    return colorMap[color] || colorMap.gold
  }

  const getIconColor = (color) => {
    if (isHex) return color
    const colorMap = {
      blue:   '#5296dc',
      green:  '#28a745',
      gold:   '#c9a96e',
      gray:   '#6c757d',
      yellow: '#e6a817',
      amber:  '#ef6c00',
      red:    '#c62828',
      purple: '#633cda',
      indigo: '#633cda',
      brown:  '#795548',
    }
    return colorMap[color] || colorMap.gold
  }

  const renderIcon = () => {
    // A ready-made icon element (e.g. a lucide-react icon) is used as is
    if (iconType === 'node') return icon
    if (iconType === 'image') {
      const filter = getIconFilter(iconColor)
      return <img src={iconSrc} alt={iconAlt} className="metric-card__image" style={{ width: imageSize, height: imageSize, filter: `brightness(0) saturate(100%) ${filter}` }} />
    }

    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {icon}
      </svg>
    )
  }

  return (
    <>
      <style>{`
        .metric-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .metric-card__icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(201, 169, 110, 0.15);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .metric-card__icon svg {
          width: 24px;
          height: 24px;
          overflow: visible;
        }
        .metric-card__image {
          object-fit: contain;
        }
        .metric-card__value {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--teal);
          line-height: 1;
          margin-bottom: 0.25rem;
        }
        /* Peso sign rendered with the exact size, weight and color of the digits */
        .metric-card__currency {
          font: inherit;
          color: inherit;
          margin-right: 0.05em;
        }
        .metric-card__label {
          font-size: 0.85rem;
          color: var(--text-light);
          font-weight: 500;
        }
      `}</style>
      <div className="metric-card">
        <div className="metric-card__icon" style={{ background: getIconBg(iconColor), color: getIconColor(iconColor) }}>
          {renderIcon()}
        </div>
        <div>
          <div className="metric-card__value">{value}</div>
          <div className="metric-card__label">{label}</div>
        </div>
      </div>
    </>
  )
}

export default MetricCard
