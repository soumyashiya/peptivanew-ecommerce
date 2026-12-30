import { StarIcon } from "./icons";

/**
 * Star rating row. The reference pairs solid black stars with a grey review
 * count at the same baseline — no pill, no background, no accent colour.
 */
export default function Rating({
  value,
  count,
  size = 16,
  className = "",
  countClassName = "text-small text-grey-600",
  label,
}: {
  value: number;
  count?: number | string;
  size?: number;
  className?: string;
  countClassName?: string;
  label?: string;
}) {
  return (
    /* Wraps rather than overflows: the star row is a fixed ~110px and the
       count does not hyphenate, so on a 320px card the two together exceed
       the column. Wider viewports never reach the wrap point. */
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span
        className="flex flex-none items-center gap-[2px] text-black"
        role="img"
        aria-label={`Rated ${value} out of 5`}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} size={size} fill={value - i} />
        ))}
      </span>
      {count !== undefined && (
        <span className={countClassName}>
          {count} {label ?? "reviews"}
        </span>
      )}
    </div>
  );
}
