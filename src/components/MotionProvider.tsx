"use client";

import { MotionConfig } from "motion/react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface InquiryContextValue {
  inquiryType: string;
  selectInquiryType: (type: string) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function useInquirySelection() {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error("useInquirySelection must be used within MotionProvider");
  }
  return ctx;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [inquiryType, setInquiryType] = useState("Retail & Distribution");

  const selectInquiryType = useCallback((type: string) => {
    setInquiryType(type);
  }, []);

  const value = useMemo(
    () => ({ inquiryType, selectInquiryType }),
    [inquiryType, selectInquiryType],
  );

  return (
    <MotionConfig reducedMotion="user">
      <InquiryContext.Provider value={value}>
        {children}
      </InquiryContext.Provider>
    </MotionConfig>
  );
}
