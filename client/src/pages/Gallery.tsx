import { DetailDialog } from "@/components/DetailDialog";
import { Reveal, SiteFrame, SubLayout, SubPageBanner } from "@/components/SiteShell";
import { useConsultationDraft } from "@/context/ConsultationDraft";
import { techArchiveItems, type TechArchiveItem } from "@/data/civilData";
import { usePageMeta } from "@/hooks/usePageMeta";
import { FieldImage } from "@/components/FieldImage";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

const categories: Array<"전체" | TechArchiveItem["category"]> = [
  "전체",
  "경계·도로",
  "보행·포장",
  "배수·관로",
  "옹벽·검측",
];

export default function Gallery() {
  usePageMeta(
    "기술 및 시공 가이드",
    "공종별 핵심 시공 디테일과 현장 검측 포인트를 소개하는 선진건설(주) 기술 아카이브",
  );
  const { setDraft } = useConsultationDraft();
  const [selectedCat, setSelectedCat] = useState<(typeof categories)[number]>("전체");
  const [activeItem, setActiveItem] = useState<TechArchiveItem | null>(null);

  const filtered =
    selectedCat === "전체"
      ? techArchiveItems
      : techArchiveItems.filter((item) => item.category === selectedCat);

  return (
    <SiteFrame>
      <SubPageBanner
        eyebrow="TECHNICAL ARCHIVE"
        title="기술 소개"
        description="공종별 핵심 시공 디테일과 선진건설(주)이 중점 관리하는 현장 검측 포인트를 소개합니다."
        crumbs="기술 소개 / 기술 · 시공 아카이브"
        image="/seonjin-05.jpg"
      />

      <SubLayout section="gallery">
        <article className="sj-article">
          <Reveal className="sj-article__header">
            <span className="sj-eyebrow">CONSTRUCTION QUALITY ARCHIVE</span>
            <h2>
              공종별 핵심 시공 포인트와
              <br />
              <em>현장 품질 검측 기준</em>
            </h2>
            <p>
              공종별 검토 항목을 설명하는 자료입니다. 사진은 이해를 돕기 위한 예시이며 실제 현장에 적용할 기준은 설계도서와 현장 여건에 따라 달라집니다.
            </p>
          </Reveal>

          <div className="sj-filter-tabs" role="group" aria-label="공종별 기술 분류">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCat === cat}
                className={selectedCat === cat ? "is-active" : ""}
                onClick={() => setSelectedCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="sj-gallery-grid">
            {filtered.map((item) => (
              <Reveal key={item.id} className="sj-gallery-card">
                <div className="sj-gallery-card__img">
                  <FieldImage
                    src={item.image}
                    alt={`${item.title} (${item.subtitle})`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{item.category}</span>
                </div>
                <div className="sj-gallery-card__body">
                  <small>{item.subtitle}</small>
                  <h3 id={item.id} tabIndex={-1}>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul>
                    {item.specList.map((spec) => (
                      <li key={spec}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="sj-gallery-card__btn sj-js-only"
                    onClick={event => { event.currentTarget.focus({ preventScroll: true }); setActiveItem(item); }}
                  >
                    상세 기준 확대 보기 <ArrowRight size={14} />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </article>
      </SubLayout>

      {activeItem && (
        <DetailDialog titleId="sj-tech-modal-title" caption={activeItem.subtitle} onClose={() => setActiveItem(null)}>
            <div className="sj-modal__media">
              <FieldImage loading="eager" src={activeItem.image} alt={`${activeItem.title} 시공 검측 기준`} decoding="async" />
              <span>{activeItem.category}</span>
            </div>
            <div className="sj-modal__body">
              <h2 id="sj-tech-modal-title">{activeItem.title}</h2>
              <p>{activeItem.description}</p>
              <div className="sj-modal__box">
                <strong>현장 필수 검측 리스트</strong>
                <ul>
                  {activeItem.specList.map((spec) => (
                    <li key={spec}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sj-modal__actions">
                <Link
                  href="/consultation"
                  className="sj-btn sj-btn--primary"
                  onClick={() => {
                    setDraft((prev) => ({ ...prev, title: prev.title || `${activeItem.title} 관련 상담 문의` }));
                    setActiveItem(null);
                  }}
                >
                  유사 현장 상담 작성하기 <ArrowRight size={16} />
                </Link>
              </div>
            </div>
        </DetailDialog>
      )}
    </SiteFrame>
  );
}
