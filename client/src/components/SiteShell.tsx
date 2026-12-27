import { moveDialogFocus } from "@/lib/dialogFocus";
import { company, businessDisplayName, isLive, online } from "@/config/company";
import { InspectorLoader } from "@/components/InspectorLoader";
import { assetPath } from "@/lib/assets";
import { FieldImage } from "@/components/FieldImage";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  Mail,
  Menu,
  MessageSquareText,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "wouter";

export const navGroups = [
  {
    key: "company",
    label: "회사소개",
    summary: "현장 중심 시공 원칙과 기업 개요",
    href: "/company",
    links: [
      { label: "인사말 · 기업개요", href: "/company" },
      { label: "오시는길 · 시공권역", href: "/location" },
    ],
  },
  {
    key: "services",
    label: "시공분야",
    summary: "4대 전문 공정 범위와 안전 약속",
    href: "/services/scope",
    links: [
      { label: "전문 공정 범위", href: "/services/scope" },
      { label: "고객과의 약속 · 안전수칙", href: "/services/promise" },
    ],
  },
  {
    key: "gallery",
    label: "기술 소개",
    summary: "공종별 핵심 시공 디테일과 검측 기준",
    href: "/gallery",
    links: [{ label: "기술 · 시공 아카이브", href: "/gallery" }],
  },
  {
    key: "notices",
    label: "고객센터",
    summary: "시공 안내 공지 및 상담 전 체크리스트",
    href: "/notices",
    links: [
      { label: "공지사항 · 시공안내", href: "/notices" },
      { label: "상담 전 확인사항", href: "/notices/pre-check" },
    ],
  },
  {
    key: "consultation",
    label: "온라인상담",
    summary: "현장 조건 정리 및 견적·실측 문의",
    href: "/consultation",
    links: [{ label: "온라인 견적·상담 작성", href: "/consultation" }],
  },
] as const;

export type SubSectionKey = (typeof navGroups)[number]["key"] | "legal";

const subMap: Record<SubSectionKey, { title: string; en: string; items: ReadonlyArray<{ label: string; href: string }> }> = {
  company: { title: "회사소개", en: "COMPANY", items: navGroups[0].links },
  services: { title: "시공분야", en: "WORK SCOPE", items: navGroups[1].links },
  gallery: { title: "기술 소개", en: "TECH ARCHIVE", items: navGroups[2].links },
  notices: { title: "고객센터", en: "SUPPORT", items: navGroups[3].links },
  consultation: {
    title: "온라인상담",
    en: "CONSULTATION",
    items: [
      { label: "온라인 견적·상담 작성", href: "/consultation" },
      { label: "상담 전 확인사항", href: "/notices/pre-check" },
    ],
  },
  legal: {
    title: "법적 고지",
    en: "LEGAL NOTICE",
    items: [
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "이용약관", href: "/terms" },
      { label: "이메일무단수집거부", href: "/email-policy" },
    ],
  },
};

const normalizePath = (p: string) => p.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";

export function BrandLogo({ inverse = false, lazy = false }: { inverse?: boolean; lazy?: boolean }) {
  return (
    <Link href="/" className="sj-brand" aria-label={`${company.name} 홈으로 이동`}>
      <img loading={lazy ? "lazy" : "eager"} width={842} height={214} src={assetPath(inverse ? "seonjin-logo-white.png" : "seonjin-logo.png")} alt={`${company.name} 로고`} />
    </Link>
  );
}

export function SiteHeader() {
  const [location] = useLocation();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 1081px)");
    const reset = () => { if (desktop.matches) setMobileOpen(false); else setActiveIndex(null); };
    desktop.addEventListener("change", reset);
    return () => desktop.removeEventListener("change", reset);
  }, []);

  const normLoc = normalizePath(location);
  const isGroupActive = (group: (typeof navGroups)[number]) =>
    group.links.some((link) => normLoc === normalizePath(link.href)) ||
    (group.key === "services" && (normLoc === "/services" || normLoc.startsWith("/services/"))) ||
    (group.key === "notices" && normLoc.startsWith("/notices/")) ||
    (group.key === "consultation" && normLoc.startsWith("/consultation"));

  useEffect(() => {
    setActiveIndex(null);
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (headerRef.current?.querySelector(".sj-megamenu")?.contains(document.activeElement)) {
        headerRef.current.querySelectorAll<HTMLAnchorElement>(".sj-gnb__item > a")[activeIndex]?.focus({ preventScroll: true });
      }
      setActiveIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  useLayoutEffect(() => {
    if (!mobileOpen) return;
    const menu = drawerRef.current;
    const root = document.getElementById("root");
    if (!menu) return;

    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    const prevInert = root?.inert ?? false;
    if (root) root.inert = true;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
      } else if (event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        moveDialogFocus(menu, event.shiftKey);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (root) root.inert = prevInert;
      document.body.style.overflow = prevOverflow;
      const target = menuBtnRef.current?.isConnected ? menuBtnRef.current : prevFocus;
      target?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="sj-header-wrap"
        ref={headerRef}
        onMouseLeave={() => {
          if (!headerRef.current?.querySelector(".sj-megamenu")?.contains(document.activeElement)) setActiveIndex(null);
        }}
        onBlur={(e) => {
          if (!headerRef.current?.contains(e.relatedTarget as Node | null)) setActiveIndex(null);
        }}
      >
        <a className="sj-skip" href="#main-content">
          본문 바로가기
        </a>

        <div className="sj-utility-bar">
          <div className="sj-utility-bar__inner">
            <p>
              <ShieldCheck size={14} aria-hidden="true" />
              <span>정밀 토목 · 도로경계 · 보행환경 · 우수배수 책임시공</span>
            </p>
            <nav aria-label="상단 보조 메뉴">
              <Link href="/notices/pre-check">사전 체크리스트</Link>
              <Link href="/consultation">견적·상담 안내</Link>
              <Link href="/privacy">개인정보처리방침</Link>
            </nav>
          </div>
        </div>

        <div className="sj-header">
          <div className="sj-header__inner">
            <BrandLogo />

            <nav className="sj-gnb" aria-label="주요 메뉴">
              {navGroups.map((group, idx) => (
                <div
                  key={group.key}
                  className={`sj-gnb__item ${activeIndex === idx ? "is-open" : ""}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <Link
                    href={group.href}
                    className={isGroupActive(group) ? "is-active" : ""}
                    aria-current={normLoc === group.href ? "page" : isGroupActive(group) ? "location" : undefined}
                    aria-controls="sj-megamenu"
                    aria-expanded={activeIndex === idx}
                    onFocus={() => setActiveIndex(idx)}
                    onKeyDown={(event) => {
                      if (event.key !== "ArrowDown") return;
                      event.preventDefault();
                      setActiveIndex(idx);
                      requestAnimationFrame(() => {
                        headerRef.current?.querySelectorAll(".sj-megamenu__col")[idx]?.querySelector("a")?.focus();
                      });
                    }}
                  >
                    <span>{group.label}</span>
                    <ChevronDown size={14} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </nav>

            <div className="sj-header__cta">
              <Link href="/consultation" className="sj-header__consult-btn">
                <MessageSquareText size={16} aria-hidden="true" />
                <span>온라인 견적·상담</span>
              </Link>
              <button
                ref={menuBtnRef}
                type="button"
                className="sj-mobile-trigger sj-js-only"
                aria-haspopup="dialog"
                aria-label="전체 메뉴 열기"
                aria-expanded={mobileOpen}
                aria-controls={mobileOpen ? "sj-mobile-drawer" : undefined}
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>

          <div id="sj-megamenu" className={`sj-megamenu ${activeIndex !== null ? "is-open" : ""}`} inert={activeIndex === null} aria-hidden={activeIndex === null}>
            <div className="sj-megamenu__inner">
              <div className="sj-megamenu__intro">
                <span>SEONJIN CIVIL ENGINEERING</span>
                <strong>현장 여건을 먼저 읽는 정밀 시공</strong>
                <p>경계석·보행포장·배수로·외부시설 정비까지 표준 시방과 검측 기준으로 안내합니다.</p>
                <Link href="/notices/pre-check" onClick={() => setActiveIndex(null)}>
                  상담 전 체크사항 보기 <ArrowRight size={14} />
                </Link>
              </div>
              <div className="sj-megamenu__columns">
                {navGroups.map((group, idx) => (
                  <div key={group.key} onFocus={() => setActiveIndex(idx)} className={`sj-megamenu__col ${activeIndex === idx ? "is-highlighted" : ""}`}>
                    <strong>{group.label}</strong>
                    <ul>
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} onClick={() => setActiveIndex(null)}>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {mobileOpen &&
        createPortal(
          <div
            id="sj-mobile-drawer"
            ref={drawerRef}
            className="sj-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="전체 메뉴"
            tabIndex={-1}
            hidden={!mobileOpen}
          >
            <div className="sj-mobile-drawer__top" onClick={event => {
              if ((event.target as HTMLElement).closest("a")) setMobileOpen(false);
            }}>
              <BrandLogo inverse />
              <button ref={closeBtnRef} type="button" onClick={() => setMobileOpen(false)} aria-label="전체 메뉴 닫기">
                <X size={25} />
              </button>
            </div>
            <p className="sj-mobile-drawer__caption">SEONJIN CONSTRUCTION · MENU</p>
            <nav
              className="sj-mobile-drawer__nav"
              aria-label="모바일 주요 메뉴"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) setMobileOpen(false);
              }}
            >
              {navGroups.map((group, idx) => (
                <section key={group.key} className="sj-mobile-drawer__group">
                  <div className="sj-mobile-drawer__head">
                    <span>0{idx + 1}</span>
                    <Link href={group.href}>{group.label}</Link>
                  </div>
                  <div className="sj-mobile-drawer__links">
                    {group.links.map((link) => (
                      <Link key={link.href} href={link.href} aria-current={normLoc === normalizePath(link.href) ? "page" : undefined}>
                        {link.label} <ChevronRight size={14} />
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
              <div className="sj-mobile-drawer__legal">
                <Link href="/privacy">개인정보처리방침</Link>
                <Link href="/terms">이용약관</Link>
                <Link href="/email-policy">이메일무단수집거부</Link>
              </div>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}

export function SubPageBanner({
  eyebrow,
  title,
  description,
  crumbs,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: string;
  image: string;
}) {
  return (
    <section className="sj-sub-banner">
      <FieldImage className="sj-banner-photo" src={image} sizes="100vw" loading="eager" fetchPriority="high" alt="" />
      <div className="sj-sub-banner__veil" />
      <div className="sj-sub-banner__inner">
        <p className="sj-sub-banner__crumbs">
          <Link href="/">홈</Link> <span>/</span> {crumbs}
        </p>
        <span className="sj-sub-banner__eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="sj-sub-banner__desc">{description}</p>
      </div>
    </section>
  );
}

export function SubLayout({ section, children }: { section: SubSectionKey; children: ReactNode }) {
  const [location] = useLocation();
  const normLoc = normalizePath(location);
  const group = subMap[section];

  return (
    <div className="sj-sub-container">
      <aside className="sj-lnb" aria-label={`${group.title} 메뉴`}>
        <div className="sj-lnb__header">
          <span>{group.en}</span>
          <strong>{group.title}</strong>
        </div>
        <nav className="sj-lnb__nav">
          {group.items.map((item) => {
            const active =
              normLoc === normalizePath(item.href) ||
              (item.href === "/services/scope" && (normLoc === "/services" || (normLoc.startsWith("/services/") && normLoc !== "/services/promise"))) ||
              (item.href === "/consultation" && normLoc === "/consultation/list");
            return (
              <Link key={item.href} href={item.href} className={active ? "is-active" : ""} aria-current={active ? "page" : undefined}>
                <span>{item.label}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className="sj-lnb__help">
          <span className="sj-lnb__help-tag">FIELD INQUIRY</span>
          <strong>현장 실측 · 견적 상담</strong>
          <p>현장 위치, 필요한 공정과 희망 일정을 정리해 두세요.</p>
          {isLive && company.phone && <dl>
            <div><dt>대표연락처</dt><dd><a className="direct-contact" href={"tel:" + company.phone.replace(/[^+\d]/g, "")}>{company.phone}</a></dd></div>
            <div><dt>운영시간</dt><dd>{company.hours}</dd></div>
          </dl>}
          <Link href="/consultation" className="sj-lnb__help-btn">
            온라인 상담 작성 <ArrowRight size={15} />
          </Link>
          <Link href="/notices/pre-check" className="sj-lnb__help-sub">
            <ClipboardCheck size={14} /> 상담 전 체크리스트
          </Link>
        </div>
      </aside>

      <div className="sj-sub-main">{children}</div>
    </div>
  );
}

export function FloatingQuickBar() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  function dismiss() { setOpen(false); trigger.current?.focus({ preventScroll: true }); }
  useEffect(() => { if (open) close.current?.focus({ preventScroll: true }); }, [open]);

  return (
    <aside className={`sj-floating sj-js-only ${open ? "is-open" : ""}`} aria-label="빠른 상담 도구"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false); }}
      onKeyDown={event => { if (event.key === "Escape" && open) dismiss(); }}>
      {open && (
        <div className="sj-floating__panel" role="dialog" aria-label="상담 연결 안내">
          <div className="sj-floating__panel-head">
            <span>QUICK GUIDE</span>
            <button ref={close} type="button" onClick={dismiss} aria-label="상담 안내 닫기">
              <X size={16} />
            </button>
          </div>
          <strong>선진건설(주) 상담 창구</strong>
          <p>{!isLive ? "검토용 화면입니다. 예시로 상담 초안을 작성해 볼 수 있습니다." : online ? "문의 내용을 전송한 뒤 접수번호를 확인하세요." : "상담 초안을 작성한 뒤 메일 앱이나 웹메일에서 직접 보내세요."}</p>
          {company.phone && company.email && <div className="sj-floating__info">
            <div><Phone size={15} /><a className="direct-contact" href={"tel:" + company.phone.replace(/[^+\d]/g, "")}>{company.phone}</a></div>
            <div><Mail size={15} /><a className="direct-contact" href={"mailto:" + company.email}>{company.email}</a></div>
          </div>}
          <Link href="/notices/pre-check" className="sj-floating__sublink" onClick={() => setOpen(false)}>
            <FileCheck2 size={15} /> 사전 체크리스트 먼저 보기
          </Link>
        </div>
      )}
      <div className="sj-floating__bar">
        <button
          type="button"
          ref={trigger}
          className="sj-floating__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <Phone size={18} aria-hidden="true" />
          <span>상담안내</span>
        </button>
        <Link href="/consultation" className="sj-floating__cta" onClick={() => setOpen(false)}>
          <span>온라인상담</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}

export function SiteFooter() {
  return (
    <footer className="sj-footer">
      <div className="sj-footer__top">
        <div className="sj-footer__top-inner">
          <nav className="sj-footer__legal-nav" aria-label="법적 고지 및 약관 메뉴">
            <Link href="/privacy" className="is-emphasized">
              개인정보처리방침
            </Link>
            <Link href="/terms">이용약관</Link>
            <Link href="/email-policy">이메일무단수집거부</Link>
            <Link href="/notices/pre-check">상담 전 확인사항</Link>
            <Link href="/location">오시는길</Link>
          </nav>
          <button
            type="button"
            className="sj-footer__top-btn sj-js-only"
            onClick={() => {
              document.querySelector<HTMLAnchorElement>("header .sj-brand")?.focus({ preventScroll: true });
              window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
            }}
            aria-label="TOP · 맨 위로 이동"
          >
            <ArrowUp size={16} />
            <span>TOP</span>
          </button>
        </div>
      </div>

      <div className="sj-footer__body">
        <div className="sj-footer__brand-col">
          <BrandLogo inverse lazy />
          <p className="sj-footer__en">{company.nameEn}</p>
          <p className="sj-footer__slogan">도로경계 · 보행포장 · 우수배수 · 외부기반 정밀시공 전문기업</p>
        </div>

        <div className="sj-footer__info-col">
          <dl className="sj-footer__ledger" aria-label="기업 기본 정보">
            <div>
              <dt>{isLive ? "상호(법인명)" : "시안 상호"}</dt>
              <dd>{businessDisplayName}</dd>
            </div>
            {company.ceo && <div><dt>대표자</dt><dd>{company.ceo}</dd></div>}
            {company.businessNumber && <div><dt>사업자등록번호</dt><dd>{company.businessNumber}</dd></div>}
            {company.licenseInfo && <div><dt>건설업 등록</dt><dd>{company.licenseInfo}</dd></div>}
            {isLive && <div><dt>시공 가능 지역</dt><dd>{company.serviceRegion}</dd></div>}
            {company.address && <div><dt>사업장 소재지</dt><dd>{company.address}</dd></div>}
            {company.phone && <div><dt>대표번호</dt><dd><a href={"tel:" + company.phone.replace(/[^+\d]/g, "")}>{company.phone}</a></dd></div>}
            {company.fax && <div><dt>팩스</dt><dd>{company.fax}</dd></div>}
            {company.email && <div><dt>이메일</dt><dd><a href={"mailto:" + company.email}>{company.email}</a></dd></div>}
          </dl>
          <div className="sj-footer__copy">
            <small>{company.copyright}</small>
            {!isLive && <span>업체 확인용 시안입니다. 실제 문의는 접수되지 않습니다.</span>}
          </div>
        </div>

        <div className="sj-footer__cta-col">
          <span>ONLINE CONSULTATION</span>
          <strong>{isLive ? "현장 실측 및 시공 문의" : "현장 실측 문의 준비"}</strong>
          <p>{isLive ? company.hours : "현장 조건과 희망 일정 정리"}</p>
          <Link href="/consultation">
            {isLive ? "온라인 견적·상담 바로가기" : "상담 양식 미리보기"} <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

// A full document already starts at the browser-selected scroll position.
let hasMountedFrame = false;

export function SiteFrame({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  useEffect(() => {
    const resetScroll = hasMountedFrame;
    hasMountedFrame = true;
    const card = document.getElementById(window.location.hash.slice(1));
    if (card?.matches(".sj-gallery-card h3[id]")) {
      card.scrollIntoView({ behavior: "instant", block: "start" });
      card.focus({ preventScroll: true });
      return;
    }
    if (window.location.hash && document.getElementById(window.location.hash.slice(1))) return;
    if (resetScroll) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [location]);

  return (
    <div className="sj-site">
      <SiteHeader />
      <noscript>
        <nav className="sj-nojs-nav" aria-label="주요 메뉴">
          {navGroups.map((g) => (
            <Link key={g.href} href={g.href}>
              {g.label}
            </Link>
          ))}
          <Link href="/privacy">개인정보처리방침</Link>
        </nav>
      </noscript>
      <main id="main-content" tabIndex={-1} className="sj-main">
        {children}
      </main>
      <SiteFooter />
      <FloatingQuickBar />
      <InspectorLoader />
    </div>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Observe first, then animate only blocks that were initially below the viewport.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("is-visible");
        observer.disconnect();
      } else if (entry.boundingClientRect.top > 0) {
        el.classList.add("is-waiting");
      }
    }, { rootMargin: "100px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`sj-reveal ${className}`}>
      {children}
    </div>
  );
}
