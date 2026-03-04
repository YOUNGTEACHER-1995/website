import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="MAISON 패션 브랜드 히어로 이미지"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-foreground/50" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-6 text-xs tracking-[0.4em] text-primary-foreground/80 uppercase">
          Since 2015
        </p>
        <h1 className="font-serif text-5xl leading-tight tracking-tight text-primary-foreground md:text-7xl lg:text-8xl text-balance">
          Style that
          <br />
          defines you
        </h1>
        <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-primary-foreground/80">
          당신만의 스타일을 완성하는 프리미엄 패션.
          <br />
          MAISON은 지속 가능한 아름다움을 추구합니다.
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#story"
            className="border border-primary-foreground bg-primary-foreground px-10 py-3.5 text-xs tracking-widest text-foreground transition-colors hover:bg-transparent hover:text-primary-foreground"
          >
            BRAND STORY
          </Link>
          <Link
            href="#collection"
            className="border border-primary-foreground/60 px-10 py-3.5 text-xs tracking-widest text-primary-foreground transition-colors hover:border-primary-foreground hover:bg-primary-foreground hover:text-foreground"
          >
            COLLECTION
          </Link>
        </div>
      </div>
    </section>
  )
}
