type Props = { checked: boolean; onChange: (on: boolean) => void; label: string; className?: string }

export function Tick({ checked, onChange, label, className = '' }: Props) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      aria-label={label}
      className={`tick ${className}`}
    />
  )
}
