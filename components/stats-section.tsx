const stats = [
  { number: "120K+", label: "누적 고객 수" },
  { number: "12", label: "오프라인 매장" },
  { number: "98%", label: "고객 만족도" },
  { number: "30+", label: "글로벌 파트너" },
]

export function StatsSection() {
  return (
    <section className="border-y border-border bg-secondary py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-5xl tracking-tight text-foreground md:text-6xl">
                {stat.number}
              </p>
              <p className="mt-3 text-sm tracking-wide text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
