/**
 * Shared button styles with the full state set: hover, active (pressed),
 * focus (global :focus-visible ring) and disabled. Apply to <Link>, <a> or <button>.
 */
const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 transition-[background-color,color,border-color,transform] duration-300 ease-brand active:scale-98 motion-reduce:active:scale-100 disabled:pointer-events-none disabled:bg-disabled disabled:text-disabled-foreground aria-disabled:pointer-events-none aria-disabled:bg-disabled aria-disabled:text-disabled-foreground";

const variants = {
  primary: "bg-brand-primary text-on-brand hover:bg-brand-hover",
  secondary:
    "border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-on-brand",
  onBrand: "bg-surface text-brand-primary hover:bg-brand-background",
} as const;

const sizes = { md: "button-md", sm: "button-sm" } as const;

export function buttonClasses(
  variant: keyof typeof variants = "primary",
  size: keyof typeof sizes = "md",
): string {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}

/** Tertiary action: a text link in brand colour, used beside a primary button. */
export const textLinkClasses =
  "group inline-flex items-center gap-2 button-md text-brand-primary underline-offset-4 hover:underline";
