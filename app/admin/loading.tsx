export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-48 bg-muted/20 rounded" />
        <div className="h-4 w-96 bg-muted/20 rounded" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-[120px] bg-muted/20 rounded-lg" />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <div className="lg:col-span-4 h-[400px] bg-muted/20 rounded-lg" />
        <div className="lg:col-span-3 h-[400px] bg-muted/20 rounded-lg" />
      </div>
    </div>
  )
}
