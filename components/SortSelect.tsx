export interface SortOption<T extends string> {
  value: T;
  label: string;
}

interface SortSelectProps<T extends string> {
  value: T;
  options: SortOption<T>[];
  onChange: (value: T) => void;
  label?: string;
}

/** Controlled dropdown for choosing how a list is ordered. */
export default function SortSelect<T extends string>({
  value,
  options,
  onChange,
  label = "Sort by",
}: SortSelectProps<T>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="sort" className="text-sm font-bold">
        {label}
      </label>
      <select
        id="sort"
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="sticker-input rounded-full px-5 shadow-sticker-sm"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
