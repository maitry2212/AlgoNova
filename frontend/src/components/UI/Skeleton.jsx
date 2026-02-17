/**
 * Skeleton loading components for premium loading states.
 */

export function SkeletonLine({ width = '100%', height = '16px', className = '' }) {
    return (
        <div
            className={`skeleton ${className}`}
            style={{ width, height }}
        />
    );
}

export function SkeletonCard({ className = '' }) {
    return (
        <div className={`glass-card p-6 ${className}`}>
            <SkeletonLine width="60%" height="24px" className="mb-4" />
            <SkeletonLine width="100%" height="14px" className="mb-2" />
            <SkeletonLine width="80%" height="14px" className="mb-2" />
            <SkeletonLine width="40%" height="14px" />
        </div>
    );
}

export function SkeletonQuestion() {
    return (
        <div className="space-y-4">
            <SkeletonLine width="30%" height="20px" />
            <SkeletonCard />
            <div className="glass-card p-6">
                <SkeletonLine width="100%" height="200px" />
            </div>
        </div>
    );
}
