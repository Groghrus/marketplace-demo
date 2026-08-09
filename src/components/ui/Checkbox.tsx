import { type InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "../../lib/utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id: externalId, ...props }, ref) => {
    const generatedId = useId();
    const id = externalId ?? generatedId;

    return (
      <label htmlFor={id} className="flex items-center gap-2 cursor-pointer group">
        <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
          <input
            ref={ref}
            id={id}
            type="checkbox"
            className="peer absolute inset-0 cursor-pointer opacity-0"
            {...props}
          />
          <span
            className={cn(
              "flex h-4 w-4 items-center justify-center rounded border transition-colors",
              "border bg-bg group-hover:border-primary",
              "peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-1",
              "peer-checked:bg-primary peer-checked:border-primary peer-checked:text-primary-fg",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
              className,
            )}
          >
            <svg
              className="hidden peer-checked:block h-3 w-3"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="2 6 5 9 10 3" />
            </svg>
          </span>
        </span>
        {label && (
          <span className="text-sm text-fg select-none">{label}</span>
        )}
      </label>
    );
  },
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
export type { CheckboxProps };
