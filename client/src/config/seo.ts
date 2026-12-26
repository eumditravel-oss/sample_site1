import { seonjinNotices } from "@/data/civilData";
import { guides } from "@/data/guides";
import { company } from "./company";

/**
 * ============================================================================
 * [중앙 집중형 SEO 관리 설정 파일 — 선진건설(주)]
 * 정식 도메인 연결, 검색엔진(네이버·구글·Bing) 소유권 인증 코드 등록,
 * 페이지별 검색 제목·설명·키워드·색인 여부 수정은 모두 이 파일 한 곳에서 관리합니다.
 * 웹사이트 접속 주소 뒤에 `?seo=1`을 붙이면 화면 내 [SEO 진단 인스펙터]가 열립니다.
 * ============================================================================
 */
export const seoConfig = {
  // Use VITE_SITE_URL to move both the paths and the metadata.
  siteUrl:
    (import.meta.env.VITE_SITE_URL || "https://eumditravel-oss.github.io/sample_site1/").replace(/\/+$/, "") + "/",
  siteName: company.name,
  locale: "ko_KR",
  language: "ko",
  ogImage: "social-preview.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "선진건설(주) 공정 안내와 현장 사진 예시",
  defaultKeywords: [company.name],
  // 검색엔진 웹마스터 도구 소유권 확인 메타태그 코드 (발급받은 content 값만 입력하면 전 페이지 <head>에 자동 삽입)
  verification: {
    naver: null as string | null, // 예: "a1b2c3d4e5f6..." (네이버 서치어드바이저)
    google: null as string | null, // 예: "xyz123..." (Google Search Console)
    bing: null as string | null, // 예: "123ABC..." (Bing Webmaster Tools)
  },
} as const;

export const siteUrl = seoConfig.siteUrl;

export type SeoPageEntry = {
  title: string;
  description: string;
  keywords: string[];
  heading: string;
  breadcrumb: string;
  indexable: boolean;
};

export const seoPages: Record<string, SeoPageEntry> = {
  "/": {
    title: "도로 경계석·보도블록·배수로 공사 안내",
    description:
      "경계석 교체, 보도블록 침하 보수, 우수 배수로 정비와 외부시설 유지보수의 작업 범위를 비교하고 공종별 견적 준비 자료를 확인하세요.",
    keywords: ["선진건설", "도로경계석시공", "보행로포장", "우수배수로시공", "단지부대토목"],
    heading: "기초부터 마감선까지 현장 기준을 지키는 정밀 시공",
    breadcrumb: "홈",
    indexable: true,
  },
  "/company": {
    title: "회사소개와 현장 검토 절차",
    description:
      "선진건설의 시공 분야를 소개하고 측량, 기초 다짐, 포장 마감 등 현장 검토 단계와 사업자 정보의 공개 현황을 안내합니다.",
    keywords: ["선진건설 회사소개", "토목전문건설", "현장실측시공", "기초다짐시공"],
    heading: "회사소개",
    breadcrumb: "회사소개",
    indexable: true,
  },
  "/location": {
    title: "사업장 위치 및 현장 방문 안내",
    description:
      "사업장 주소와 방문 가능 시간의 공개 상태, 공동주택·공장·상업시설별 현장 실측 상담에 필요한 준비 자료를 안내합니다.",
    keywords: ["선진건설 오시는길", "현장출장실측", "토목보수상담", "단지보수시공"],
    heading: "오시는길",
    breadcrumb: "오시는길",
    indexable: true,
  },
  "/services/scope": {
    title: "경계석·포장·배수로·외부시설 공정 범위",
    description:
      "경계석과 연석, 보도블록, 측구와 집수정, 옹벽과 진입로 보수에 쓰이는 자재와 주요 공정을 비교하고 견적에서 별도 협의할 항목을 확인하세요.",
    keywords: ["화강경계석교체", "보도블록보수", "스틸그레이팅시공", "U형측구설치", "아스콘부분보수"],
    heading: "공정 범위",
    breadcrumb: "전문 공정 범위",
    indexable: true,
  },
  "/services/promise": {
    title: "공사 견적과 현장 관리 원칙",
    description:
      "견적서에서 포함 내역과 추가 협의 항목을 구분하는 방법, 통행이 있는 단지의 작업 전 확인 사항과 마감 검토 절차를 소개합니다.",
    keywords: ["토목견적기준", "현장안전관리", "보행자안전통로", "책임시공원칙"],
    heading: "고객과의 약속",
    breadcrumb: "고객과의 약속",
    indexable: true,
  },
  "/gallery": {
    title: "경계석·보행로·측구 시공 기술 가이드",
    description:
      "경계석 선형, 보행로의 단차와 투수블록 기층, 측구와 옹벽 배수, 현장 측량 등 공종별로 살펴볼 항목을 사진 예시와 함께 정리했습니다.",
    keywords: ["경계석시공기준", "투수블록기층다짐", "무장애점자블록", "측구배수구배", "광파기검측"],
    heading: "기술 소개",
    breadcrumb: "기술 소개",
    indexable: true,
  },
  "/notices": {
    title: "공사 문의·계절별 준비 안내",
    description:
      "사진과 대략적인 수량을 정리하는 방법부터 계절에 따른 일정 협의, 통행 계획, 철거비 등 공사 문의 전에 살펴볼 내용을 검색할 수 있습니다.",
    keywords: ["선진건설 공지사항", "토목시공안내", "동절기포장관리", "견적문의안내"],
    heading: "공지사항",
    breadcrumb: "공지사항",
    indexable: true,
  },
  "/notices/pre-check": {
    title: "현장 실측과 공사 견적 준비 체크리스트",
    description:
      "필요한 공정과 착수 희망 시기, 현장 위치와 사진, 차량 진입 가능 여부를 확인하고 선택한 항목을 상담 초안으로 옮기세요.",
    keywords: ["토목견적체크리스트", "현장실측준비", "보도블록견적문의", "배수로공사문의"],
    heading: "상담 전 확인사항",
    breadcrumb: "상담 전 확인사항",
    indexable: true,
  },
  "/consultation": {
    title: "공사 견적 및 실측 문의 초안 작성",
    description:
      "공사 위치, 공정, 착수 희망 시기와 문의 내용을 한 번에 정리하세요. 작성한 내용을 복사하거나 기기의 이메일 앱에서 확인한 뒤 직접 보낼 수 있습니다.",
    keywords: ["선진건설 상담신청", "토목공사견적문의", "경계석견적", "보도블록시공문의"],
    heading: "온라인상담",
    breadcrumb: "온라인상담",
    indexable: true,
  },
  "/privacy": {
    title: "개인정보처리방침",
    description:
      "문의 초안이 작성되는 위치와 이메일 앱·클립보드로 전달되는 과정, 개인정보 처리방침의 등록 상태를 확인할 수 있습니다.",
    keywords: ["선진건설 개인정보처리방침"],
    heading: "개인정보처리방침",
    breadcrumb: "개인정보처리방침",
    indexable: false,
  },
  "/terms": {
    title: "이용약관",
    description: "웹사이트의 공사 안내와 자료를 이용하는 방법 및 정식 이용 조건의 등록 상태를 확인할 수 있습니다.",
    keywords: ["선진건설 이용약관"],
    heading: "이용약관",
    breadcrumb: "이용약관",
    indexable: false,
  },
  "/email-policy": {
    title: "이메일무단수집거부",
    description:
      "이메일 주소의 무단 수집 거부 안내와 공사 문의에 사용할 이메일 주소의 공개 여부를 확인할 수 있습니다.",
    keywords: ["이메일무단수집거부"],
    heading: "이메일무단수집거부",
    breadcrumb: "이메일무단수집거부",
    indexable: false,
  },
};

for (const guide of guides) {
  seoPages["/services/" + guide.slug] = {
    title: guide.heading,
    heading: guide.heading,
    breadcrumb: guide.heading,
    description: guide.lead,
    keywords: [guide.heading],
    indexable: true,
  };
}

for (const post of seonjinNotices) {
  seoPages["/notices/" + post.slug] = {
    title: post.title,
    heading: post.title,
    breadcrumb: post.title,
    description: post.summary,
    keywords: [post.badge, post.checkTitle],
    indexable: true,
  };
}

export const seoAliases: Record<string, string> = {
  "/services": "/services/scope",
  "/consultation/list": "/consultation",
};

export function seoForPath(path: string) {
  const normalized = path.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  const canonicalPath = Object.hasOwn(seoAliases, normalized) ? seoAliases[normalized] : normalized;
  const page = Object.hasOwn(seoPages, canonicalPath) ? seoPages[canonicalPath] : null;
  if (!page) return null;
  const isAlias = normalized !== canonicalPath;
  const url = canonicalPath === "/" ? siteUrl : `${siteUrl}${canonicalPath.slice(1)}/`;
  const ogImageUrl = `${siteUrl}${seoConfig.ogImage}`;
  const robots =
    page.indexable && !isAlias
      ? "index,follow,max-image-preview:large,max-snippet:-1"
      : page.indexable
        ? "index,follow"
        : "noindex,follow";
  return {
    ...page,
    routePath: normalized,
    canonicalPath,
    url,
    ogImageUrl,
    robots,
    keywordString: [...new Set([company.name, ...page.keywords])].join(", "),
    pageTitle: `${page.title} | ${company.name}`,
  };
}

export function indexableRoutes() {
  return Object.entries(seoPages)
    .filter(([, entry]) => entry.indexable)
    .map(([route]) => route);
}

export function structuredData(page: NonNullable<ReturnType<typeof seoForPath>>) {
  const siteId = siteUrl + "#website";
  const orgId = siteUrl + "#organization";
  const crumbId = page.url + "#breadcrumb";
  const graph: Record<string, unknown>[] = [];
  // A trading name in a mock-up does not establish a local business or a publisher.
  const approved = company.identityVerified && Boolean(company.legalName);
  if (approved) {
    graph.push({
      "@type": company.address ? "GeneralContractor" : "Organization",
      "@id": orgId,
      name: company.name,
      legalName: company.legalName,
      alternateName: company.nameEn,
      url: siteUrl,
      logo: siteUrl + "seonjin-logo.png",
      image: page.ogImageUrl,
      ...(company.phone && { telephone: company.phone }),
      ...(company.email && { email: company.email }),
      ...(company.address && {
        address: { "@type": "PostalAddress", streetAddress: company.address, addressCountry: "KR" },
      }),
    });
  }
  graph.push({
    "@type": "WebSite",
    "@id": siteId,
    name: seoConfig.siteName,
    url: siteUrl,
    inLanguage: "ko-KR",
    ...(approved && { publisher: { "@id": orgId } }),
  });
  const post = seonjinNotices.find(item => "/notices/" + item.slug === page.canonicalPath);
  const isHome = page.canonicalPath === "/";
  const guide = guides.find((item) => "/services/" + item.slug === page.canonicalPath);
  graph.push({
    "@type": "WebPage",
    "@id": page.url + "#webpage",
    url: page.url,
    name: page.pageTitle,
    description: page.description,
    inLanguage: "ko-KR",
    isPartOf: { "@id": siteId },
    ...(approved && { about: { "@id": orgId } }),
    ...(post && {
      mainEntity: {
        "@type": "Article",
        "@id": page.url + "#article",
        mainEntityOfPage: { "@id": page.url + "#webpage" },
        headline: post.title,
        inLanguage: "ko-KR",
        articleSection: post.badge,
        description: post.summary,
        articleBody: [...post.body, post.checkTitle, ...post.checks].join("\n"),
        ...(post.date && { datePublished: post.date }),
        ...(approved && { author: { "@id": orgId } }),
      },
    }),
    ...(!isHome && { breadcrumb: { "@id": crumbId } }),
  });
  if (!isHome) {
    const trail = [{ name: "홈", item: siteUrl }];
    if (post) trail.push({ name: "공지사항", item: siteUrl + "notices/" });
    if (guide) trail.push({ name: "공정 범위", item: siteUrl + "services/scope/" });
    trail.push({ name: page.breadcrumb, item: page.url });
    graph.push({
      "@type": "BreadcrumbList",
      "@id": crumbId,
      itemListElement: trail.map((entry, i) => ({ "@type": "ListItem", position: i + 1, ...entry })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
