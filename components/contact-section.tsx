import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="mb-4 text-xs tracking-[0.3em] text-muted-foreground uppercase">
            Contact Us
          </p>
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            함께 이야기 나눠요
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
            비즈니스 제안, 입점 문의, 또는 어떤 질문이든 편하게 연락해 주세요.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-center border border-border bg-card p-8 text-center">
            <MapPin className="mb-4 h-6 w-6 text-accent" />
            <h3 className="mb-2 text-sm font-medium tracking-wide text-foreground">
              본사 주소
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              서울특별시 강남구
              <br />
              테헤란로 123
            </p>
          </div>

          <div className="flex flex-col items-center border border-border bg-card p-8 text-center">
            <Phone className="mb-4 h-6 w-6 text-accent" />
            <h3 className="mb-2 text-sm font-medium tracking-wide text-foreground">
              전화 문의
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              02-1234-5678
              <br />
              고객센터: 1588-0000
            </p>
          </div>

          <div className="flex flex-col items-center border border-border bg-card p-8 text-center">
            <Mail className="mb-4 h-6 w-6 text-accent" />
            <h3 className="mb-2 text-sm font-medium tracking-wide text-foreground">
              이메일
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              hello@maison.kr
              <br />
              biz@maison.kr
            </p>
          </div>

          <div className="flex flex-col items-center border border-border bg-card p-8 text-center">
            <Clock className="mb-4 h-6 w-6 text-accent" />
            <h3 className="mb-2 text-sm font-medium tracking-wide text-foreground">
              운영 시간
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              월 - 금: 09:00 ~ 18:00
              <br />
              토/일/공휴일 휴무
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="mailto:hello@maison.kr"
            className="inline-block border border-primary bg-primary px-10 py-3.5 text-xs tracking-widest text-primary-foreground transition-colors hover:bg-transparent hover:text-primary"
          >
            SEND A MESSAGE
          </Link>
        </div>
      </div>
    </section>
  )
}
