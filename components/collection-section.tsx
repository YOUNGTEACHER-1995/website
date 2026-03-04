import Image from "next/image"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const collections = [
  {
    image: "/images/collection-1.jpg",
    title: "Essentials",
    description: "매일의 기본을 완성하는 에센셜 라인",
  },
  {
    image: "/images/collection-2.jpg",
    title: "Premium Fabric",
    description: "엄선된 최고급 소재의 프리미엄 라인",
  },
  {
    image: "/images/collection-3.jpg",
    title: "Season Collection",
    description: "2026 S/S 시즌 컬렉션",
  },
]

export function CollectionSection() {
  return (
    <section id="collection" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Collection
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              MAISON의 컬렉션을
              <br />
              만나보세요
            </h2>
          </div>
          <Link
            href="#"
            className="group flex items-center gap-2 border-b border-foreground pb-1 text-sm tracking-wide text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            전체 보기
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {collections.map((item) => (
            <Link
              key={item.title}
              href="#"
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 transition-colors duration-500 group-hover:bg-foreground/10" />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-xl tracking-wide text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
