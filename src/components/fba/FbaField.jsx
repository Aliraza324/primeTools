const FbaField = ({ name, label, unit, hint, value, error, onChange }) => {
  const id = `fba-${name}`
  const note = error ?? hint

  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-medium">
        {label}
      </label>
      <div
        className={`mt-1.5 flex items-center rounded-lg border-2 bg-white focus-within:border-brand ${
          error ? 'border-red-600' : 'border-line'
        }`}
      >
        {unit === '$' && <span className="pl-3.5 text-muted">$</span>}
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
          className="h-12 w-full min-w-0 bg-transparent px-2.5 text-lg font-semibold tabular-nums outline-none"
        />
        {unit === '%' && <span className="pr-3.5 text-muted">%</span>}
      </div>
      {note && (
        <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? 'font-medium text-red-700' : 'text-muted'}`}>
          {note}
        </p>
      )}
    </div>
  )
}

export default FbaField
