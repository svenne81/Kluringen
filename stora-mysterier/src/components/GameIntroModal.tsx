import { useState } from "react";
import { t, useLocale } from "@/i18n";

interface GameIntroModalProps {
  open: boolean;
  onClose: () => void;
}

const STEP_KEYS = [
  {
    icon: "🧭",
    title: "intro.step1Title",
    body: "intro.step1Body",
  },
  {
    icon: "🗂️",
    title: "intro.step2Title",
    body: "intro.step2Body",
  },
  {
    icon: "🔍",
    title: "intro.step3Title",
    body: "intro.step3Body",
  },
  {
    icon: "📺",
    title: "intro.step4Title",
    body: "intro.step4Body",
  },
] as const;

export function GameIntroModal({ open, onClose }: GameIntroModalProps) {
  const [locale] = useLocale();
  const [step, setStep] = useState(0);

  if (!open) return null;

  const current = STEP_KEYS[step] ?? STEP_KEYS[0];
  const isLast = step === STEP_KEYS.length - 1;

  function handleClose() {
    setStep(0);
    onClose();
  }

  return (
    <div
      className="intro-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t("intro.dialogLabel", undefined, locale)}
      data-testid="game-intro-modal"
    >
      <div className="intro-modal-card">
        <div className="intro-modal-top">
          <span className="intro-modal-kicker">
            {t("intro.kicker", { step: step + 1, total: STEP_KEYS.length }, locale)}
          </span>
          <button
            type="button"
            className="ghost intro-skip-top"
            onClick={handleClose}
            data-testid="intro-skip-btn"
          >
            {t("intro.skip", undefined, locale)}
          </button>
        </div>

        <div className="intro-modal-icon" aria-hidden="true">
          {current.icon}
        </div>
        <h2 className="intro-modal-title">{t(current.title, undefined, locale)}</h2>
        <p className="intro-modal-body">{t(current.body, undefined, locale)}</p>

        <div className="intro-modal-dots" aria-hidden="true">
          {STEP_KEYS.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              className={idx === step ? "intro-dot active" : "intro-dot"}
              onClick={() => setStep(idx)}
              aria-label={t("intro.kicker", { step: idx + 1, total: STEP_KEYS.length }, locale)}
            />
          ))}
        </div>

        <div className="intro-modal-actions">
          {step > 0 ? (
            <button type="button" className="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))}>
              {t("intro.back", undefined, locale)}
            </button>
          ) : (
            <button type="button" className="ghost" onClick={handleClose}>
              {t("intro.skip", undefined, locale)}
            </button>
          )}
          {isLast ? (
            <button
              type="button"
              className="primary"
              onClick={handleClose}
              data-testid="intro-finish-btn"
            >
              {t("intro.start", undefined, locale)}
            </button>
          ) : (
            <button
              type="button"
              className="primary"
              onClick={() => setStep((s) => Math.min(STEP_KEYS.length - 1, s + 1))}
              data-testid="intro-next-btn"
            >
              {t("intro.next", undefined, locale)}
            </button>
          )}
        </div>
        <p className="fine intro-modal-hint">{t("intro.reopenHint", undefined, locale)}</p>
      </div>
    </div>
  );
}
