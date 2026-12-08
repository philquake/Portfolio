/**
 * Filter with no JavaScript: radios plus :has(). Children marked data-group="a b"
 * stay visible when the checked option is "all" or one of their groups.
 */
export function CssFilter({
  id,
  label,
  options,
  barClass,
  children,
}: {
  id: string;
  label: string;
  options: (readonly [value: string, label: string])[];
  barClass: string;
  children: React.ReactNode;
}) {
  const css = options
    .map(([value]) => `#${id}:has(input[value="${value}"]:checked) [data-group]:not([data-group~="${value}"]){display:none}`)
    .join("");
  return (
    <div id={id}>
      <style>{css}</style>
      <fieldset className={barClass}>
        <legend className="sr-only">{label}</legend>
        {[["all", "All"] as const, ...options].map(([value, text]) => (
          <label
            key={value}
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-b-2 border-transparent has-[:checked]:border-current has-[:focus-visible]:outline-2"
          >
            <input type="radio" name={id} value={value} defaultChecked={value === "all"} className="sr-only" />
            {text}
          </label>
        ))}
      </fieldset>
      {children}
    </div>
  );
}
