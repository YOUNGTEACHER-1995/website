import Image from "next/image"

export function BrandStory() {
  return (
    <section id="story" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Label */}
        <p className="mb-4 text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Our Story
        </p>
        <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
          패션 그 이상의 가치,
          <br />
          MAISON의 이야기
        </h2>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/brand-story.jpg"
              alt="MAISON 아뜰리에에서 작업하는 모습"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="mb-3 inline-block font-serif text-6xl text-accent lg:text-7xl">
                01
              </span>
              <h3 className="mb-4 text-lg font-medium tracking-wide text-foreground">
                시작의 순간
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                2015년, 서울의 작은 아뜰리에에서 시작된 MAISON은 &quot;좋은 옷이란 무엇인가&quot;라는 질문에서 출발했습니다.
                단순한 트렌드를 넘어, 입는 이의 개성과 삶을 담아내는 옷을 만들고자 했습니다.
              </p>
            </div>

            <div>
              <span className="mb-3 inline-block font-serif text-6xl text-accent lg:text-7xl">
                02
              </span>
              <h3 className="mb-4 text-lg font-medium tracking-wide text-foreground">
                지속 가능한 패션
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                환경을 생각하는 소재 선택부터 윤리적 생산 과정까지, MAISON은 패션 산업의 지속 가능성을 위해 끊임없이 고민합니다.
                좋은 옷은 오래 입을 수 있어야 한다는 신념으로 제품을 만듭니다.
              </p>
            </div>

            <div>
              <span className="mb-3 inline-block font-serif text-6xl text-accent lg:text-7xl">
                03
              </span>
              <h3 className="mb-4 text-lg font-medium tracking-wide text-foreground">
                글로벌 비전
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                한국을 넘어 아시아, 그리고 세계 시장에서 MAISON의 철학을 전하고 있습니다.
                현재 국내 12개 매장과 온라인 스토어를 운영하며, 해외 진출을 활발히 추진 중입니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
