import Image from "next/image"

export function TeamSection() {
  return (
    <section id="team" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text Content */}
          <div>
            <p className="mb-4 text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Our Team
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              열정으로 만드는
              <br />
              패션의 미래
            </h2>
            <p className="mt-8 leading-relaxed text-muted-foreground">
              MAISON의 팀은 디자이너, 패턴메이커, 소재 전문가, 마케터 등 각 분야의 최고 전문가들로 구성되어 있습니다.
              다양한 배경과 경험을 가진 80여 명의 팀원들이 하나의 목표 아래 모여 최고의 패션을 만들어갑니다.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <p className="font-serif text-4xl text-foreground">80+</p>
                <p className="mt-2 text-sm text-muted-foreground">팀원</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-foreground">15+</p>
                <p className="mt-2 text-sm text-muted-foreground">디자이너</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-foreground">8</p>
                <p className="mt-2 text-sm text-muted-foreground">국적</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-foreground">10년</p>
                <p className="mt-2 text-sm text-muted-foreground">평균 경력</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/team.jpg"
              alt="MAISON 팀이 함께 작업하는 모습"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
