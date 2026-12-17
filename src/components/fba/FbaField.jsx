const FbaField = ({ name, label, unit, hint, value, error, onChange }) => {
  const id = `fba-${name}`
  const note = error ?? hint

  return (
    <div className="grid grid-cols-[1fr_7.5rem] items-center gap-x-3 sm:block">
      <label htmlFor={id} className="block text-[15px] leading-snug font-medium">
        {label}
      </label>
      <div
        className={`flex items-center sm:mt-1.5 rounded-lg border-2 bg-white focus-within:border-brand ${
          error ? 'border-red-600' : 'border-line'
        }`}
      >
        {unit === '$' && <span className="pl-3 text-muted sm:pl-3.5">$</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min="0"
          max={unit === '%' ? 100 : undefined}
          step="0.01"
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${id}-note` : undefined}
          className="h-11 w-full min-w-0 bg-transparent px-2 text-base font-semibold tabular-nums outline-none sm:h-12 sm:px-2.5 sm:text-lg"
        />
        {unit === '%' && <span className="pr-3 text-muted sm:pr-3.5">%</span>}
      </div>
      {note && (
        <p id={`${id}-note`} className={`col-span-2 mt-1 text-sm sm:mt-1.5 ${error ? 'font-medium text-red-700' : 'text-muted'}`}>
          {note}
        </p>
      )}
    </div>
  )
}

export default FbaField
