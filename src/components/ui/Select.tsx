import {
  type HTMLAttributes,
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "../../lib/utils";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  error?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
}

const Select = forwardRef<HTMLDivElement, SelectProps>(
  ({ className, label, error, placeholder = "Select...", options, value, onChange, ...props }, ref) => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selected = options.find((o) => o.value === value);

    const handleClickOutside = useCallback((e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }, []);

    useEffect(() => {
      if (open) {
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
      }
    }, [open, handleClickOutside]);

    const select = (opt: SelectOption) => {
      onChange?.(opt.value);
      setOpen(false);
    };

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-fg-secondary">{label}</label>
        )}
        <div ref={containerRef} className="relative">
          <div
            ref={ref}
            role="combobox"
            aria-expanded={open}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(!open); }
              if (e.key === "Escape") setOpen(false);
              if (e.key === "ArrowDown" && open) {
                e.preventDefault();
                const idx = options.findIndex((o) => o.value === value);
                const next = idx < options.length - 1 ? idx + 1 : 0;
                onChange?.(options[next].value);
              }
              if (e.key === "ArrowUp" && open) {
                e.preventDefault();
                const idx = options.findIndex((o) => o.value === value);
                const prev = idx > 0 ? idx - 1 : options.length - 1;
                onChange?.(options[prev].value);
              }
            }}
            className={cn(
              "flex h-10 w-full items-center rounded-lg border bg-bg px-3 text-sm text-fg cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              open && "ring-2 ring-primary",
              error && "border-destructive focus-visible:ring-destructive",
              className,
            )}
            onClick={() => setOpen(!open)}
            {...props}
          >
            <span className={cn("flex-1", !selected && "text-fg-muted")}>
              {selected ? selected.label : placeholder}
            </span>
            <svg
              className={cn("h-4 w-4 shrink-0 text-fg-muted transition-transform", open && "rotate-180")}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
            </svg>
          </div>

          {open && (
            <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-xl border bg-popover p-1 shadow-lg">
              {options.length === 0 ? (
                <div className="px-2 py-4 text-center text-sm text-fg-muted">
                  No options
                </div>
              ) : (
                options.map((opt) => (
                  <div
                    key={opt.value}
                    role="option"
                    aria-selected={opt.value === value}
                    onClick={() => select(opt)}
                    className={cn(
                      "relative flex cursor-pointer select-none items-center rounded-lg px-2 py-1.5 text-sm outline-none transition-colors",
                      "hover:bg-secondary hover:text-fg",
                      opt.value === value
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-popover-fg",
                    )}
                  >
                    {opt.label}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>
    );
  },
);
Select.displayName = "Select";

export { Select };
export type { SelectProps, SelectOption };
