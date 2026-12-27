import "../style/skeleton.scss"

export default function PlanSkeleton({ history = false }) {
    return (
        <div className={history ? "plan-skeleton history" : "plan-skeleton"} role="status">
            <span className="loading-label">
                {history ? "Loading your plans…" : "Loading your interview plan…"}
            </span>
            {!history && <div aria-hidden="true" className="skeleton-heading">
                <span /><span /><span />
            </div>}
            {[0, 1, 2].map(index => (
                <div aria-hidden="true" className="skeleton-row" key={index}>
                    <span /><span /><span />
                </div>
            ))}
        </div>
    )
}
