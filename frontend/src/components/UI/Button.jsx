/**
 * Reusable Button component with variants and loading state.
 */

import { Loader2 } from 'lucide-react';

export default function Button({
    children,
    variant = 'primary',
    loading = false,
    disabled = false,
    icon: Icon,
    className = '',
    ...props
}) {
    const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';

    return (
        <button
            className={`${baseClass} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
            ) : Icon ? (
                <Icon className="w-4 h-4" />
            ) : null}
            {children}
        </button>
    );
}
