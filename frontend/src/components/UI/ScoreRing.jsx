/**
 * Score Ring - circular progress indicator for scores.
 */

export default function ScoreRing({ score, maxScore = 10, size = 80 }) {
    const radius = (size - 8) / 2;
    const circumference = 2 * Math.PI * radius;
    const progress = (score / maxScore) * circumference;
    const offset = circumference - progress;

    const getColor = () => {
        if (score >= 8) return 'var(--color-brand-success)';
        if (score >= 5) return 'var(--color-brand-warning)';
        return 'var(--color-brand-danger)';
    };

    return (
        <div className="score-ring" style={{ width: size, height: size }}>
            <svg width={size} height={size}>
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--color-border-subtle)"
                    strokeWidth="4"
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={getColor()}
                    strokeWidth="4"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                />
            </svg>
            <span className="score-ring-value" style={{ color: getColor(), fontSize: size * 0.25 }}>
                {score}
            </span>
        </div>
    );
}
