export default function ProgressButton({ busy, busyLabel, children, disabled, ...props }) {
    // Stacking both labels keeps nearby actions in place while the request runs.
    return (
        <button {...props} className="button" aria-busy={busy} disabled={busy || disabled}>
            <span aria-hidden={busy}>{children}</span>
            <span aria-hidden={!busy}>{busyLabel}</span>
        </button>
    )
}
