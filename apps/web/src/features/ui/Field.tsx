import type { ReactElement, ReactNode } from "react";

interface FieldProps {
  readonly id: string;
  readonly label: string;
  /** Shown after the label in a lighter weight, such as "(optional)". */
  readonly hint?: string;
  readonly error?: string | null;
  readonly className?: string;
  /** The control. Give it `id`, plus `aria-invalid` and `aria-describedby={errorId(id)}` when it can fail. */
  readonly children: ReactNode;
}

export function errorId(id: string): string {
  return `${id}-error`;
}

export function Field({ id, label, hint, error, className = "", children }: FieldProps): ReactElement {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[15px] font-semibold">
        {label} {hint ? <span className="font-normal text-slate">{hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={errorId(id)} className="flex items-start gap-2 text-sm leading-snug font-semibold">
          <span
            aria-hidden="true"
            className="flex size-5 flex-none items-center justify-center rounded-full bg-gold text-[13px] font-extrabold text-ink"
          >
            !
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}
