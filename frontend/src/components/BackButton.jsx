const BackButton = ({ onClick, label = '← Back', style }) => (
  <>
    <button className="back-button" onClick={onClick} type="button" style={style}>
      {label}
    </button>
    <style>{`
      .back-button {
        position: absolute;
        top: 1.5rem;
        left: 1.5rem;
        z-index: 2;
        background: var(--teal);
        border: none;
        color: var(--white);
        padding: 0.5rem 1rem;
        border-radius: 999px;
        cursor: pointer;
        font-weight: 600;
        font-size: 0.9rem;
        font-family: inherit;
        box-shadow: var(--shadow-sm);
        transition: background 0.2s;
      }

      .back-button:hover {
        background: var(--teal-light);
      }
    `}</style>
  </>
)

export default BackButton
