export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex rounded-sm border border-border/70 bg-primarySoft/55 px-2.5 py-1 text-xs font-medium text-foreground">
      {children}
    </span>
  )
}
