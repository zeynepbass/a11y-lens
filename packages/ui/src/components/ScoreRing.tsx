type ScoreRingProps = {
  value: number;
  label: string;
  caption: string;
  size?: number;
};

const radius = 52;
const circumference = 2 * Math.PI * radius;

export const ScoreRing = ({ value, label, caption, size = 176 }: ScoreRingProps) => (
  <div className="al-score" role="img" aria-label={label}>
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle className="al-score__track" cx="60" cy="60" r={radius} fill="none" strokeWidth="4" />
      <circle
        className="al-score__value"
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        strokeWidth="12"
        strokeDasharray={`${(value / 100) * circumference} ${circumference}`}
        transform="rotate(-90 60 60)"
      />
    </svg>
    <span className="al-score__text" aria-hidden="true">
      <span className="al-score__number">{value}</span>
      <span className="al-score__label">{caption}</span>
    </span>
  </div>
);
