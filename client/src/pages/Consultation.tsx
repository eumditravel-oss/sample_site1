import { DraftTools, useReturnToDraft } from "@/components/DraftTools";
import { prepareText, validateDraft, openDraft } from "@/lib/draft";
import { Reveal, SiteFrame, SubLayout, SubPageBanner } from "@/components/SiteShell";
import { company } from "@/config/company";
import { initialDraft, useConsultationDraft, type ConsultationDraft } from "@/context/ConsultationDraft";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ArrowUpRight, Copy, Mail, Send, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "wouter";

export default function Consultation() {
  usePageMeta(
    "온라인 견적·상담 신청",
    "현장 위치, 필요 공정, 희망 일정을 정리해 안전하게 문의 초안을 작성하는 선진건설(주) 온라인상담",
  );
  const { draft, setDraft, scrollPosition } = useConsultationDraft();
  const copyVersion = useRef(0);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setReady(true);
  }, []);

  useReturnToDraft(scrollPosition);

  const updateField =
    (key: keyof Pick<ConsultationDraft, "applicantName" | "phone" | "location" | "workType" | "schedule" | "title" | "message">) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      ++copyVersion.current;
      setFeedback("");
      setFallback(false);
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ++copyVersion.current;
    if (!validateDraft(event.currentTarget)) return;
    if (!draft.agreed) { setFeedback("이메일 초안 작성 전 안내를 확인해 주세요."); return; }
    const result = openDraft("[시공상담] " + draft.title, text);
    setFallback(result.fallback);
    setFeedback(result.note);
  };

  const handleCopy = async () => {
    if (!text) {
      setFeedback("복사할 내용이 없습니다. 문의 항목을 하나 이상 입력해 주세요.");
      return;
    }
    const version = ++copyVersion.current;
    try {
      await navigator.clipboard.writeText(text);
      if (version !== copyVersion.current) return;
      setFallback(false);
      setFeedback("입력한 내용을 클립보드에 복사했습니다. 받는 사람과 첨부 자료를 확인한 뒤 직접 보내세요.");
    } catch {
      if (version !== copyVersion.current) return;
      setFallback(true);
      setFeedback("클립보드 복사에 실패했습니다. 아래 초안을 선택해 직접 복사해 주세요.");
    }
  };

  return (
    <SiteFrame>
      <SubPageBanner
        eyebrow="ONLINE CONSULTATION"
        title="온라인상담"
        description="현장 위치와 필요한 공정을 정리해 실측 및 견적 문의를 준비하세요."
        crumbs="온라인상담 / 온라인 견적·상담 신청"
        image="/seonjin-01.jpg"
      />

      <SubLayout section="consultation">
        <article className="sj-article">
          <Reveal className="sj-article__header">
            <span className="sj-eyebrow">INQUIRY DRAFT</span>
            <h2>
              현장 여건을 정리해
              <br />
              <em>신속한 견적·실측 검토</em>를 요청하세요.
            </h2>
            <p>
              이 화면은 문의 초안을 작성하는 곳입니다. 사이트에서 자동 접수되지 않으며, 이메일 앱이나 웹메일에서 직접 보내야 합니다. 새로고침하면 작성 중인 내용은 사라집니다.
            </p>
          </Reveal>

          <noscript>
            <div className="sj-notice-callout">
              <p>온라인 상담 초안 생성 기능은 브라우저의 자바스크립트 활성화가 필요합니다.</p>
            </div>
          </noscript>

          <form className="sj-consult-form" onSubmit={handleSubmit}>
            {!company.email && <p className="draft-status">수신 이메일 확인 중 · 실제 개인정보 입력은 수신처가 확인된 뒤에 해 주세요.</p>}
            <div className="sj-consult-form__grid">
              <div>
                <label htmlFor="sj-name">성함 / 업체(단지)명 *</label>
                <input
                  id="sj-name"
                  name="applicantName"
                  required
                  disabled={!ready}
                  autoComplete="name"
                  placeholder="예: 홍길동 / OO아파트 관리사무소"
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
                  disabled={!ready}
                  autoComplete="tel"
                  placeholder="예: 010-1234-5678 또는 일반전화"
                  value={draft.phone}
                  onChange={updateField("phone")}
                />
              </div>

              <div className="is-full">
                <label htmlFor="sj-location">현장 위치 (주소) *</label>
                <input
                  id="sj-location"
                  name="location"
                  required
                  disabled={!ready}
                  placeholder="시·군·구 및 도로명/지번 주소 (개략 위치 가능)"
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
                  disabled={!ready}
                  value={draft.workType}
                  onChange={updateField("workType")}
                >
                  <option value="" disabled>
                    공정 유형을 선택하세요
                  </option>
                  <option value="경계·도로 구조물 시공">경계·도로 구조물 시공 (경계석·연석·낮춤)</option>
                  <option value="보행환경·블록 포장 정비">보행환경·블록 포장 정비 (보도·투수·점자블록)</option>
                  <option value="우수·배수로 및 관로 부대토목">우수·배수로 및 관로 부대토목 (측구·그레이팅)</option>
                  <option value="외부 기반시설·옹벽 유지보수">외부 기반시설·옹벽 유지보수 (보강토·석축·보수)</option>
                  <option value="복합 공정 · 현장 진단 요청">복합 공정 · 현장 방문 진단 요청</option>
                </select>
              </div>

              <div>
                <label htmlFor="sj-schedule">희망 착수 시기 *</label>
                <select
                  id="sj-schedule"
                  name="schedule"
                  required
                  disabled={!ready}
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
                  required
                  disabled={!ready}
                  placeholder="예: 단지 내 보도블록 침하 보수 및 배수 측구 정비 문의"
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
                  disabled={!ready}
                  placeholder="대략적인 작업 길이(m)나 면적(㎡), 파손 상태, 장비 진입 가능 여부 등을 적어주시면 더욱 정확한 안내가 가능합니다."
                  value={draft.message}
                  onChange={updateField("message")}
                />
                <span id="draft-count" className={draft.message.length >= 3800 ? "draft-count is-long" : "draft-count"}>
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
                <table className="sj-spec-table" aria-label="온라인상담 개인정보 수집·이용 고지">
                  <tbody>
                    <tr>
                      <th scope="row">수집·이용 목적</th>
                      <td>공사 견적·실측 문의 내용 확인, 현장 검토 및 회신 연락</td>
                    </tr>
                    <tr>
                      <th scope="row">수집 항목</th>
                      <td>성함·업체명, 연락처, 위치, 희망 공정과 일정, 제목·내용, 이메일 발송 시 발신 주소</td>
                    </tr>
                    <tr>
                      <th scope="row">보유 및 이용기간</th>
                      <td>양식은 사이트 서버에 저장되지 않습니다. {company.retentionNotice ?? "이메일 수신처의 보관·삭제 기준은 확인 중입니다."}</td>
                    </tr>
                    <tr>
                      <th scope="row">선택 안내</th>
                      <td>안내를 확인하지 않으면 이메일 초안이 열리지 않습니다. 작성한 내용은 직접 복사할 수 있습니다.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="sj-consent-panel__check">
                <input
                  id="sj-agree"
                  type="checkbox"
                  required
                  disabled={!ready}
                  checked={draft.agreed}
                  onChange={(e) => {
                    const checked = e.currentTarget.checked;
                    setDraft((p) => ({ ...p, agreed: checked }));
                  }}
                />
                <div>
                  <label htmlFor="sj-agree">
                    [필수] 개인정보 처리 안내를 확인했습니다. 이메일 초안은 수신자 확인 후 직접 발송합니다.
                  </label>
                  <Link id="draft-privacy" href="/privacy" onClick={(event) => {
                    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) scrollPosition.current = window.scrollY;
                  }}>
                    개인정보 처리 안내 보기 <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {!company.email && (
              <p className="sj-consult-form__info">
                <Mail size={16} /> 메일 앱이 열리면 확인된 수신 주소를 직접 입력해 주세요. 웹메일에서는 ‘상담 내용 복사’를 이용하세요.
              </p>
            )}

            <div className="sj-consult-form__actions">
              <button type="submit" className="sj-btn sj-btn--primary" disabled={!ready}>
                <Send size={16} /> 이메일 상담 초안 열기
              </button>
              <button type="button" className="sj-btn sj-btn--outline" disabled={!ready} onClick={handleCopy}>
                <Copy size={16} /> 상담 내용 복사
              </button>
            </div>

            <DraftTools
              text={ready ? text : ""}
              hasData={ready && Object.values(draft).some(Boolean)}
              announce={note => { ++copyVersion.current; setFeedback(note); }}
              onClear={() => {
                setDraft(initialDraft);
                setFallback(false);
                scrollPosition.current = null;
              }}
            />
            {feedback && (
              <output className="sj-consult-form__output" aria-live="polite">
                {feedback}
              </output>
            )}
            {fallback && <div className="draft-fallback is-wide">
              <label htmlFor="draft-text">복사용 문의 초안</label>
              <textarea readOnly id="draft-text" value={text} rows={8} onFocus={event => event.currentTarget.select()} />
            </div>}
          </form>
        </article>
      </SubLayout>
    </SiteFrame>
  );
}
