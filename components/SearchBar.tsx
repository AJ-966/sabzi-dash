interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

/** Controlled search input. The parent owns the text, so it can filter a list. */
export default function SearchBar({
  value,
  onChange,
  placeholder = "Search products…",
  label = "Search",
}: SearchBarProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="search" className="text-sm font-bold">
        {label}
      </label>
      <input
        id="search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="sticker-input rounded-full px-5 shadow-sticker-sm"
      />
    </div>
  );
}
