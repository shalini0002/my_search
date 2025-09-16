export function SkeletonResult({ count = 6 }) {
  return (
    <div className="results skeletons" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <div className="result-card skeleton" key={i}>
          <div className="skeleton-badge" />
          <div className="skeleton-line lg" />
          <div className="skeleton-line md" />
          <div className="skeleton-tags">
            <span />
            <span />
            <span />
          </div>
        </div>
      ))}
    </div>
  )
}


