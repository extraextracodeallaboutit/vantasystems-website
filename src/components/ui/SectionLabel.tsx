interface Props {
  index: string
  label: string
}

export default function SectionLabel({ index, label }: Props) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-[9px] font-mono text-orange tracking-[0.18em]">{index}</span>
      <span className="flex-1 h-px bg-border max-w-[40px]" />
      <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-muted">{label}</span>
    </div>
  )
}
