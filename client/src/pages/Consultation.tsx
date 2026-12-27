import { DraftTools, useReturnToDraft } from "@/components/DraftTools";
import { useDelivery } from "@/hooks/useDelivery";
import { DeliveryHeader, DeliveryFeedback } from "@/components/Delivery";
import { prepareText } from "@/lib/draft";
import { Reveal, SiteFrame, SubLayout, SubPageBanner } from "@/components/SiteShell";
import {
  company,
  collectionFields,
  communication,
  delivery,
  isLive,
  online,
  retention,
} from "@/config/company";
import { initialDraft, useConsultationDraft, type ConsultationDraft } from "@/context/ConsultationDraft";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ArrowUpRight, Copy, Eye, Send, ShieldCheck } from "lucide-react";
import { useEffect, useState, type ChangeEvent } from "react";
import { Link } from "wouter";

export default function Consultation() {
  usePageMeta(
    "견적·상담 작성",
    "현장 위치, 필요 공정, 희망 일정을 정리해 안전하게 문의 초안을 작성하는 선진건설(주) 온라인상담",
  );
  const { draft, setDraft, scrollPosition } = useConsultationDraft();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useReturnToDraft(scrollPosition);

  const updateField =
    (
      key: keyof Pick<
        ConsultationDraft,
        "applicantName" | "phone" | "location" | "workType" | "schedule" | "title" | "message"
      >,
    ) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      result.reset();
      const val = e.currentTarget.value;
      setDraft((prev) => ({ ...prev, [key]: val }));
    };

  const text = prepareText("견적·실측 상담", [
    ["성함 / 업체명", draft.applicantName],
    ["회신 연락처", draft.phone],
    ["현장 위치", draft.location],
    ["상담 제목", draft.title],
    ["희망 공정", draft.workType],
    ["희망 착수 시기", draft.schedule],
    ["상세 문의 내용", draft.message],
  ]);

  const clear = () => {
    setDraft(initialDraft);
    scrollPosition.current = null;
  };
  const result = useDelivery(text, "[시공상담] " + draft.title, clear);
  const disabled = !ready || result.pending;
  const hasData = ready && Object.values(draft).some(Boolean);
  const label = online ? "문의 접수" : isLive ? "메일 앱에서 초안 열기" : "작성 내용 미리보기";
  const agreement = online
    ? "[필수] 개인정보 수집 및 이용에 동의합니다."
    : isLive
      ? "[필수] 안내를 확인했습니다. 초안은 메일 앱에서 직접 발송합니다."
      : "[필수] 실제 개인정보를 입력하지 않았으며, 미리보기임을 확인했습니다.";

  return (
    <SiteFrame>
      <SubPageBanner
        eyebrow="ONLINE CONSULTATION"
        title="온라인상담"
        description="현장 위치와 필요한 공정을 정리해 실측 및 견적 문의를 준비하세요."
        crumbs="온라인상담 / 견적·상담 작성"
        image="/seonjin-01.jpg"
      />

      <SubLayout section="consultation">
        <article className="sj-article">
          <Reveal className="sj-article__header">
            <span className="sj-eyebrow">{online ? "INQUIRY" : "INQUIRY DRAFT"}</span>
            <h2>
              현장 여건을 정리해
              <br />
              <em>견적·실측 상담</em>을 준비하세요.
            </h2>
            <p>{communication} 새로고침하면 작성 중인 내용은 사라집니다.</p>
          </Reveal>

          <noscript>
            <div className="sj-notice-callout">
              <p>문의 양식을 이용하려면 브라우저에서 자바스크립트를 켜 주세요.</p>
            </div>
          </noscript>

          <form
            autoComplete={isLive ? "on" : "off"}
            className="sj-consult-form"
            data-delivery={delivery}
            data-policy={online ? company.policyEffectiveDate : undefined}
            data-days={online ? company.inboxDays : undefined}
            aria-busy={result.pending}
            onSubmit={result.submit}
          >
            <DeliveryHeader
              ready={!disabled}
              hasData={hasData}
              fill={() => {
                result.forget();
                document
                  .getElementById("draft-privacy")
                  ?.closest("form")
                  ?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input,textarea")
                  .forEach((el) => el.setCustomValidity(""));
                setDraft({
                  ...initialDraft,
                  applicantName: "예시 관리사무소",
                  phone: "000-0000-0000",
                  location: "예시 단지 정문 앞",
                  workType: "보행환경·블록 포장 정비",
                  schedule: "일정 미정 (실측 후 결정)",
                  title: "보도블록 보수 범위 문의",
                  message:
                    "정문 앞 약 12m 구간에 침하가 있습니다. 현장 실측 전에 어떤 사진과 치수를 준비해야 할까요?",
                });
                requestAnimationFrame(() => document.getElementById("sj-name")?.focus());
              }}
            />
            <div className="sj-consult-form__grid">
              <div>
                <label htmlFor="sj-name">성함 / 업체(단지)명 *</label>
                <input
                  id="sj-name"
                  name="applicantName"
                  maxLength={80}
                  required
                  disabled={disabled}
                  autoComplete={isLive ? "name" : "off"}
                  placeholder={isLive ? "이름 또는 업체명" : "예시 관리사무소"}
                  value={draft.applicantName}
                  onChange={updateField("applicantName")}
                />
              </div>

              <div>
                <label htmlFor="sj-phone">회신 연락처 *</label>
                <input
                  id="sj-phone"
                  name="phone"
                  type="tel"
                  maxLength={25}
                  required
                  disabled={disabled}
                  autoComplete={isLive ? "tel" : "off"}
                  placeholder={isLive ? "지역번호 포함 7~15자리" : "000-0000-0000"}
                  value={draft.phone}
                  onChange={updateField("phone")}
                />
              </div>

              <div className="is-full">
                <label htmlFor="sj-location">현장 위치 (주소) *</label>
                <input
                  id="sj-location"
                  name="location"
                  maxLength={255}
                  required
                  disabled={disabled}
                  placeholder="시·군·구 등 대략적인 위치"
                  value={draft.location}
                  onChange={updateField("location")}
                />
              </div>

              <div>
                <label htmlFor="sj-worktype">필요 공정 유형 *</label>
                <select
                  id="sj-worktype"
                  name="workType"
                  required
                  disabled={disabled}
                  value={draft.workType}
                  onChange={updateField("workType")}
                >
                  <option value="" disabled>
                    공정 유형을 선택하세요
                  </option>
                  <option value="경계·도로 구조물 시공">경계·도로 구조물 시공 (경계석·연석·낮춤)</option>
                  <option value="보행환경·블록 포장 정비">
                    보행환경·블록 포장 정비 (보도·투수·점자블록)
                  </option>
                  <option value="우수·배수로 및 관로 부대토목">
                    우수·배수로 및 관로 부대토목 (측구·그레이팅)
                  </option>
                  <option value="외부 기반시설·옹벽 유지보수">
                    외부 기반시설·옹벽 유지보수 (보강토·석축·보수)
                  </option>
                  <option value="복합 공정 · 현장 진단 요청">복합 공정 · 현장 방문 진단 요청</option>
                </select>
              </div>

              <div>
                <label htmlFor="sj-schedule">희망 착수 시기 *</label>
                <select
                  id="sj-schedule"
                  name="schedule"
                  required
                  disabled={disabled}
                  value={draft.schedule}
                  onChange={updateField("schedule")}
                >
                  <option value="" disabled>
                    희망 시기를 선택하세요
                  </option>
                  <option value="2주 이내 빠른 착수 희망">2주 이내 빠른 착수 희망</option>
                  <option value="1개월 이내 일정 협의">1개월 이내 일정 협의</option>
                  <option value="예산 검토용 사전 견적 문의">예산 검토용 사전 견적 문의</option>
                  <option value="일정 미정 (실측 후 결정)">일정 미정 (실측 후 결정)</option>
                </select>
              </div>

              <div className="is-full">
                <label htmlFor="sj-title">상담 제목 *</label>
                <input
                  id="sj-title"
                  name="title"
                  maxLength={160}
                  required
                  disabled={disabled}
                  placeholder="예: 보도블록 보수 문의"
                  value={draft.title}
                  onChange={updateField("title")}
                />
              </div>

              <div className="is-full">
                <label htmlFor="sj-message">상세 문의 내용 *</label>
                <textarea
                  id="sj-message"
                  aria-describedby="draft-count"
                  name="message"
                  rows={6}
                  maxLength={4000}
                  required
                  disabled={disabled}
                  placeholder="대략적인 작업 길이(m)나 면적(㎡), 파손 상태, 장비 진입 가능 여부 등을 적어주시면 더욱 정확한 안내가 가능합니다."
                  value={draft.message}
                  onChange={updateField("message")}
                />
                <span
                  id="draft-count"
                  className={draft.message.length >= 3800 ? "draft-count is-long" : "draft-count"}
                >
                  {draft.message.length.toLocaleString("ko-KR")} / 4,000자
                </span>
              </div>
            </div>

            {/* 저장 및 발송 방식 안내 */}
            <div className="sj-consent-panel" aria-label="문의 작성과 발송 안내">
              <div className="sj-consent-panel__title">
                <ShieldCheck size={17} aria-hidden="true" />
                <strong>문의 작성과 개인정보 처리 안내</strong>
              </div>
              <div className="sj-table-wrap">
                <table className="sj-spec-table" aria-label="온라인상담 작성과 개인정보 처리 안내">
                  <tbody>
                    <tr>
                      <th scope="row">{isLive ? "수집·이용 목적" : "작성 목적"}</th>
                      <td>
                        {isLive
                          ? "공사 견적·실측 문의 내용 확인, 현장 검토 및 회신 연락"
                          : "상담 양식 작성 연습과 미리보기"}
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">{isLive ? "수집 항목" : "작성 항목"}</th>
                      <td>{collectionFields}</td>
                    </tr>
                    <tr>
                      <th scope="row">{isLive ? "보유 및 이용기간" : "저장 여부"}</th>
                      <td>{retention}</td>
                    </tr>
                    <tr>
                      <th scope="row">선택 안내</th>
                      <td>
                        {online
                          ? "동의를 거부할 수 있으며 이 경우 온라인 접수가 제한됩니다."
                          : "안내 확인 전에도 내용을 복사하거나 기기에 저장할 수 있습니다."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="sj-consent-panel__check">
                <input
                  id="sj-agree"
                  type="checkbox"
                  required
                  disabled={disabled}
                  checked={draft.agreed}
                  onChange={(e) => {
                    result.reset();
                    const checked = e.currentTarget.checked;
                    setDraft((p) => ({ ...p, agreed: checked }));
                  }}
                />
                <div>
                  <label htmlFor="sj-agree">{agreement}</label>
                  <Link
                    id="draft-privacy"
                    href="/privacy"
                    onClick={(event) => {
                      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey)
                        scrollPosition.current = window.scrollY;
                    }}
                  >
                    개인정보 처리 안내 보기 <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="sj-consult-form__actions">
              <button type="submit" className="sj-btn sj-btn--primary" disabled={disabled}>
                {isLive ? <Send size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                {result.pending ? "전송 중" : label}
              </button>
              <button
                type="button"
                className="sj-btn sj-btn--outline copy-draft"
                disabled={disabled}
                onClick={result.copy}
              >
                <Copy size={16} aria-hidden="true" /> 상담 내용 복사
              </button>
            </div>
            <DeliveryFeedback text={text} result={result} />
            <DraftTools
              text={disabled ? "" : text}
              hasData={!disabled && hasData}
              announce={(note, scroll) => result.inform(note, false, scroll)}
              onClear={() => {
                result.forget();
                clear();
              }}
            />
          </form>
        </article>
      </SubLayout>
    </SiteFrame>
  );
}
