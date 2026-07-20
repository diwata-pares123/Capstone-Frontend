const MetricCard = ({ label, value, icon, iconType = 'svg', iconSrc, iconAlt = '', imageSize = '24px', iconColor = 'gold' }) => {
  const getIconFilter = (color) => {
    const colorMap = {
      blue: 'invert(58%) sepia(23%) saturate(800%) hue-rotate(174deg) brightness(103%) contrast(92%)',
      green: 'invert(60%) sepia(15%) saturate(780%) hue-rotate(84deg) brightness(102%) contrast(90%)',
      gold: 'invert(56%) sepia(39%) saturate(700%) hue-rotate(8deg) brightness(95%) contrast(90%)',
    }

    return colorMap[color] || colorMap.gold
  }

  const getIconBg = (color) => {
    const colorMap = {
      blue: 'rgba(82, 150, 220, 0.16)',
      green: 'rgba(92, 184, 92, 0.16)',
      gold: 'rgba(201, 169, 110, 0.15)',
    }

    return colorMap[color] || colorMap.gold
  }

  const renderIcon = () => {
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
        .metric-card__label {
          font-size: 0.85rem;
          color: var(--text-light);
          font-weight: 500;
        }
      `}</style>
      <div className="metric-card">
        <div className="metric-card__icon" style={{ background: getIconBg(iconColor) }}>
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
