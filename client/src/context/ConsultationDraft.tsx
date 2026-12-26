import { useLocation } from "wouter";
import { createContext, useContext, useEffect, useRef, useState, type RefObject, type Dispatch, type ReactNode, type SetStateAction } from "react";

export type ConsultationDraft = {
  applicantName: string;
  phone: string;
  location: string;
  title: string;
  workType: string;
  schedule: string;
  message: string;
  agreed: boolean;
  hasAddress: boolean;
  hasPhotos: boolean;
  hasEquipmentAccess: boolean;
  checklist: string;
};

export const initialDraft: ConsultationDraft = {
  applicantName: "",
  phone: "",
  location: "",
  title: "",
  workType: "",
  schedule: "",
  message: "",
  agreed: false,
  hasAddress: false,
  hasPhotos: false,
  hasEquipmentAccess: false,
  checklist: "",
};

const ConsultationDraftContext = createContext<{
  draft: ConsultationDraft;
  scrollPosition: RefObject<number | null>;
  setDraft: Dispatch<SetStateAction<ConsultationDraft>>;
} | null>(null);

export function ConsultationDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<ConsultationDraft>(initialDraft);
  const scrollPosition = useRef<number | null>(null);
  const [location] = useLocation();
  useEffect(() => {
    const route = location.replace(/\/+$/, "");
    if (route !== "/consultation" && route !== "/privacy") scrollPosition.current = null;
  }, [location]);
  return <ConsultationDraftContext.Provider value={{ draft, setDraft, scrollPosition }}>{children}</ConsultationDraftContext.Provider>;
}

export function useConsultationDraft() {
  const context = useContext(ConsultationDraftContext);
  if (!context) throw new Error("useConsultationDraft must be used inside ConsultationDraftProvider");
  return context;
}
