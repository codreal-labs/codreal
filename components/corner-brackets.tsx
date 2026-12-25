type CornerBracketsProps = {
  active?: boolean;
};

export default function CornerBrackets({ active = false }: CornerBracketsProps) {
  const visibility = active
    ? "opacity-100"
    : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100";

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${visibility}`}
    >
      <span className="absolute left-0 top-0 size-2 border-l border-t border-current" />
      <span className="absolute right-0 top-0 size-2 border-r border-t border-current" />
      <span className="absolute bottom-0 left-0 size-2 border-b border-l border-current" />
      <span className="absolute bottom-0 right-0 size-2 border-b border-r border-current" />
    </span>
  );
}
