import { Leaf, Gem, Heart, Sparkles } from "lucide-react"

const values = [
  {
    icon: Gem,
    title: "프리미엄 품질",
    description:
      "최고급 원단과 정교한 봉제 기술로 완성되는 제품. 하나하나 엄격한 품질 관리를 거쳐 고객에게 전달합니다.",
  },
  {
    icon: Leaf,
    title: "지속 가능성",
    description:
      "친환경 소재 사용, 탄소 중립 물류, 공정 무역 인증 공장 협력. 패션의 미래를 위한 선택을 합니다.",
  },
  {
    icon: Heart,
    title: "고객 중심",
    description:
      "개인화된 스타일링 서비스부터 편리한 교환/반품까지. 고객의 만족이 우리의 최우선 가치입니다.",
  },
  {
    icon: Sparkles,
    title: "혁신적 디자인",
    description:
      "클래식과 모던의 조화로운 균형. 트렌드에 휩쓸리지 않으면서도 시대의 감성을 담아냅니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="mb-4 text-xs tracking-[0.3em] text-primary-foreground/60 uppercase">
            Core Values
          </p>
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl text-balance">
            우리가 추구하는 가치
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-primary-foreground/70">
            MAISON은 단순히 옷을 판매하는 것이 아닌, 가치 있는 라이프스타일을 제안합니다.
          </p>
        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="group border border-primary-foreground/10 p-8 transition-colors hover:border-primary-foreground/30"
            >
              <value.icon className="mb-6 h-8 w-8 text-primary-foreground/60 transition-colors group-hover:text-accent" />
              <h3 className="mb-4 text-lg font-medium tracking-wide text-primary-foreground">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-primary-foreground/60">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
