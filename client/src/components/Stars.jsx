import { Star } from 'lucide-react';

export default function Stars({ rating = 0, size = 13, className = '' }) {
  return (
    <span
      className={`stars ${className}`}
      role="img"
      aria-label={`${Number(rating).toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((index) => {
        const fill = Math.min(1, Math.max(0, Number(rating) - (index - 1)));
        return (
          <span className="stars__star" key={index} style={{ width: size, height: size }}>
            <Star className="stars__bg" size={size} strokeWidth={1.2} />
            {fill > 0 && (
              <span className="stars__fill" style={{ width: `${fill * 100}%` }}>
                <Star size={size} strokeWidth={0} fill="currentColor" />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
