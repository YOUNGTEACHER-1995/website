import Link from "next/link"

const footerLinks = {
  company: [
    { label: "브랜드 스토리", href: "#story" },
    { label: "핵심 가치", href: "#values" },
    { label: "팀 소개", href: "#team" },
    { label: "채용 정보", href: "#" },
  ],
  shop: [
    { label: "에센셜", href: "#" },
    { label: "프리미엄", href: "#" },
    { label: "시즌 컬렉션", href: "#" },
    { label: "세일", href: "#" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "KakaoTalk", href: "#" },
  ],
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary py-16 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="font-serif text-2xl tracking-widest">
              MAISON
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/60">
              세련된 스타일과 지속 가능한 패션을 추구하는 프리미엄 패션 브랜드
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-xs tracking-[0.2em] text-primary-foreground/40 uppercase">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/60 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4 text-xs tracking-[0.2em] text-primary-foreground/40 uppercase">
              Shop
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/60 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 text-xs tracking-[0.2em] text-primary-foreground/40 uppercase">
              Social
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/60 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 md:flex-row">
          <p className="text-xs text-primary-foreground/40">
            {'\u00A9'} 2026 MAISON. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-xs text-primary-foreground/40 transition-colors hover:text-primary-foreground"
            >
              개인정보처리방침
            </Link>
            <Link
              href="#"
              className="text-xs text-primary-foreground/40 transition-colors hover:text-primary-foreground"
            >
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
