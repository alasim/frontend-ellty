import { Checkbox } from '@/components/ui/checkbox'

interface PageItemProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export function PageItem({ label, checked, onChange, disabled }: PageItemProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 rounded-md cursor-pointer transition-colors" onClick={() => !disabled && onChange(!checked)}>
      <span className="text-foreground text-sm font-medium">{label}</span>
      <Checkbox checked={checked} onChange={(e) => onChange((e.target as HTMLInputElement).checked)} disabled={disabled} className="cursor-pointer" />
    </div>
  )
}
