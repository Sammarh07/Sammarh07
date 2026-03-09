import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: Props) {
  const base =
    "focus-ring inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition duration-200";

  const styles =
    variant === "primary"
      ? "bg-brand-white text-brand-black hover:bg-brand-accent"
      : "border border-brand-border bg-transparent text-brand-white hover:border-brand-accent hover:text-brand-accent";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}