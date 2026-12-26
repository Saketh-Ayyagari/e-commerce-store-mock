// ICONS - NB uses thin, unfilled line icons at a small size.
const paths = {
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm4.7-1.8L20 20",
  account: "M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20.5c.5-4 3.3-6 7-6s6.5 2 7 6",
  bag: "M5.5 8h13v12.5h-13zM9 8V6.5a3 3 0 0 1 6 0V8",
  chevron: "m9 5 7 7-7 7",
  filter: "M4 8h16M4 16h16M9 6v4M15 14v4",
};

export function Icon({
  name,
  className = "size-5",
}: {
  name: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}
