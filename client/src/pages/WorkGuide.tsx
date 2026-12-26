import { guides } from "@/data/guides";
import { civilScopes } from "@/data/civilData";
import { SiteFrame, SubPageBanner, SubLayout } from "@/components/SiteShell";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useConsultationDraft } from "@/context/ConsultationDraft";
import { Link, useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

export default function WorkGuide() {
  const [location] = useLocation();
  const { setDraft } = useConsultationDraft();
  const slug = location.split("/").filter(Boolean).pop();
  const guide = guides.find((item) => item.slug === slug)!;
  const item = civilScopes.find((entry) => entry.slug === slug)!;
  usePageMeta(guide.heading, guide.lead);
  const prepare = () =>
    setDraft((previous) => ({
      ...previous,
      workType: item.title,
    }));
  return (
    <SiteFrame>
      <SubPageBanner
        eyebrow="FIELD GUIDE"
        title={guide.heading}
        crumbs="시공분야 / 공정별 견적 준비"
        description={item.shortDesc}
        image={item.image}
      />
      <SubLayout section="services">
        <div className="sj-article">
          <article className="work-guide">
            <nav aria-label="현재 위치">
              <Link href="/">홈</Link> / <Link href="/services/scope">공정 범위</Link> /{" "}
              <span aria-current="page">{item.title}</span>
            </nav>
            <section>
              <p className="guide-label">견적 준비 · {item.code}</p>
              <h2>견적을 요청할 때 무엇을 알려야 하나요?</h2>
              <p className="guide-lead">{guide.lead}</p>
              <ol>
                {guide.check.map((line, i) => (
                  <li key={line}>
                    <span aria-hidden="true">0{i + 1}</span>
                    {line}
                  </li>
                ))}
              </ol>
            </section>
            <section className="guide-example">
              <h2>문의 작성 예시</h2>
              <p>{guide.example}</p>
            </section>
            <section>
              <h2>공사 내역과 확인 항목</h2>
              <p>주요 대상은 {item.targets} 등입니다. 아래 항목 중 현장에 필요한 내용을 구분해 주세요.</p>
              <ul>
                {item.subWorks.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <h3>현장에서 확인할 사항</h3>
              <ul>
                {item.checkPoints.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>자주 묻는 질문</h2>
              {guide.questions.map(([question, answer]) => (
                <div key={question} className="guide-answer">
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </section>
            <div className="guide-actions">
              <Link href="/consultation" onClick={prepare}>
                이 분야로 문의 초안 작성 <ArrowRight size={17} />
              </Link>
              <Link href="/notices/pre-check">
                현장 체크리스트 <ArrowRight size={17} />
              </Link>
            </div>
            <nav aria-label="다른 분야 준비 자료" className="guide-related">
              {guides
                .filter((entry) => entry.slug !== slug)
                .map((entry) => (
                  <Link href={"/services/" + entry.slug} key={entry.slug}>
                    {entry.heading}
                    <ArrowRight size={17} />
                  </Link>
                ))}
            </nav>
          </article>
        </div>
      </SubLayout>
    </SiteFrame>
  );
}
