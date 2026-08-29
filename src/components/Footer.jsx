import logo from '../../assets/brand/flowax-logo.svg'

const links = [
  { label: '컬렉션', href: '#collection' },
  { label: '제작 철학', href: '#craft' },
  { label: 'FLOWAX 경험', href: '#experience' },
  { label: '상담', href: '#consultation' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <a className="brand-lockup brand-lockup--footer" href="#home" aria-label="FLOWAX WATCHBOX 홈">
          <img src={logo} alt="FLOWAX" width="1100" height="300" />
          <span>WATCHBOX</span>
        </a>
        <p>속도를 견디는 구조와 손끝에서 완성되는 기계적 정밀함.</p>
      </div>
      <nav aria-label="푸터 메뉴">
        {links.map((link) => (
          <a href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="site-footer__legal">
        <p>© 2026 FLOWAX WATCHBOX. 로컬 디자인 데모.</p>
        <span>개인정보처리방침 준비 중</span>
      </div>
    </footer>
  )
}
