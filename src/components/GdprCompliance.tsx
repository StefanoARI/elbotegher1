import { ShieldCheck, X, Cookie } from "lucide-react";
import { COMPANY_INFO } from "../data/storeContent";
import { TRANSLATIONS, type Locale } from "../i18n/translations";

interface GdprConsentBlockProps {
  idPrefix: string;
  locale: Locale;
  privacyAccepted: boolean;
  onPrivacyChange: (checked: boolean) => void;
  marketingAccepted?: boolean;
  onMarketingChange?: (checked: boolean) => void;
  showMarketing?: boolean;
  variant?: "light" | "dark";
  onOpenPolicy: () => void;
}

export function GdprConsentBlock({
  idPrefix,
  locale,
  privacyAccepted,
  onPrivacyChange,
  marketingAccepted = false,
  onMarketingChange,
  showMarketing = false,
  variant = "light",
  onOpenPolicy,
}: GdprConsentBlockProps) {
  const t = TRANSLATIONS[locale].gdpr;
  const isDark = variant === "dark";

  return (
    <div
      className={`p-3 rounded-xl border text-xs space-y-2 ${
        isDark
          ? "bg-[#17201a] border-[#34443a] text-[#d5d0c5]"
          : "bg-[#faf8f4] border-[#e5e0d5] text-[#423f37]"
      }`}
    >
      <label
        htmlFor={`${idPrefix}-gdpr-privacy`}
        className="flex items-start gap-2.5 cursor-pointer leading-relaxed"
      >
        <input
          id={`${idPrefix}-gdpr-privacy`}
          type="checkbox"
          required
          checked={privacyAccepted}
          onChange={(e) => onPrivacyChange(e.target.checked)}
          className={`mt-0.5 w-4 h-4 shrink-0 ${isDark ? "accent-[#e9cb6b]" : "accent-[#17201a]"}`}
        />
        <span>
          {t.requiredPrivacyLabel}{" "}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onOpenPolicy();
            }}
            className={`underline underline-offset-2 font-medium ${
              isDark ? "text-[#e9cb6b] hover:text-white" : "text-[#17201a] hover:text-[#7b5c06]"
            }`}
          >
            {t.readPolicyLink}
          </button>
        </span>
      </label>

      {showMarketing && onMarketingChange && (
        <label
          htmlFor={`${idPrefix}-gdpr-marketing`}
          className="flex items-start gap-2.5 cursor-pointer leading-relaxed"
        >
          <input
            id={`${idPrefix}-gdpr-marketing`}
            type="checkbox"
            checked={marketingAccepted}
            onChange={(e) => onMarketingChange(e.target.checked)}
            className={`mt-0.5 w-4 h-4 shrink-0 ${isDark ? "accent-[#e9cb6b]" : "accent-[#17201a]"}`}
          />
          <span className={isDark ? "text-[#b8b2a5]" : "text-[#5c594f]"}>
            {t.optionalMarketingLabel}
          </span>
        </label>
      )}

      <p
        className={`text-[11px] flex items-center gap-1.5 ${
          isDark ? "text-[#9d988b]" : "text-[#6b6659]"
        }`}
      >
        <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${isDark ? "text-[#e9cb6b]" : "text-[#7b5c06]"}`} />
        <span>{t.art13Note}</span>
      </p>
    </div>
  );
}

interface GdprPolicyModalProps {
  isOpen: boolean;
  locale: Locale;
  onClose: () => void;
}

export function GdprPolicyModal({ isOpen, locale, onClose }: GdprPolicyModalProps) {
  if (!isOpen) return null;
  const t = TRANSLATIONS[locale].gdpr;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={t.modalTitle}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#faf8f4] border border-[#e5e0d5] rounded-2xl shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white border-b border-[#e5e0d5]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#7b5c06]" />
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#17201a]">
                {t.modalTitle}
              </h2>
              <p className="text-[11px] text-[#615d52]">{t.modalSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-9 h-9 rounded-lg border border-[#e5e0d5] flex items-center justify-center text-[#17201a] hover:bg-[#f2efe8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 text-xs sm:text-sm leading-relaxed text-[#423f37]">
          <section className="p-4 bg-white border border-[#e5e0d5] rounded-xl space-y-1.5">
            <h3 className="font-semibold text-[#17201a]">
              {locale === "en"
                ? "1. Data Controller"
                : locale === "de"
                  ? "1. Verantwortlicher für die Datenverarbeitung"
                  : "1. Titolare del Trattamento"}
            </h3>
            <p>
              <strong>{COMPANY_INFO.legalName}</strong> · {COMPANY_INFO.address}
              <br />
              P.IVA: {COMPANY_INFO.piva} · C.F.: {COMPANY_INFO.cf} · Email:{" "}
              <span className="font-mono">{COMPANY_INFO.email}</span> · Tel. {COMPANY_INFO.phone1}
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-semibold text-[#17201a]">
              {locale === "en"
                ? "2. Purposes & Legal Basis (Art. 6 GDPR)"
                : locale === "de"
                  ? "2. Zwecke und Rechtsgrundlagen (Art. 6 DSGVO)"
                  : "2. Finalità e Basi Giuridiche (Art. 6 Reg. UE 2016/679)"}
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                {locale === "en"
                  ? "Order fulfillment, shipping calculation, invoicing, and support requests (Art. 6.1.b GDPR – Contract performance)."
                  : locale === "de"
                    ? "Bestellabwicklung, Versandberechnung, Rechnungsstellung und Kundenanfragen (Art. 6 Abs. 1 lit. b DSGVO – Vertragserfüllung)."
                    : "Evasione degli ordini, spedizione, fatturazione, gestione account, recensioni e risposte alle domande (Art. 6.1.b GDPR – esecuzione contrattuale e precontrattuale)."}
              </li>
              <li>
                {locale === "en"
                  ? "Fiscal and accounting compliance required by Italian and EU law (Art. 6.1.c GDPR – Legal obligation)."
                  : locale === "de"
                    ? "Erfüllung gesetzlicher Steuer- und Aufbewahrungspflichten (Art. 6 Abs. 1 lit. c DSGVO)."
                    : "Adempimenti fiscali, contabili e obblighi di legge (Art. 6.1.c GDPR – obbligo legale)."}
              </li>
              <li>
                {locale === "en"
                  ? "Newsletter & GARDA5 welcome promo strictly upon separate, optional opt-in consent (Art. 6.1.a GDPR)."
                  : locale === "de"
                    ? "Newsletter & GARDA5-Vorteilscode ausschließlich bei ausdrücklicher, freiwilliger Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)."
                    : "Invio di newsletter promozionali e codice sconto GARDA5 esclusivamente previo consenso libero, specifico e facoltativo (Art. 6.1.a GDPR), revocabile in ogni momento."}
              </li>
            </ul>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-semibold text-[#17201a]">
              {locale === "en"
                ? "3. Data Retention & Cookies"
                : locale === "de"
                  ? "3. Speicherdauer & Cookies"
                  : "3. Periodo di Conservazione e Cookie"}
            </h3>
            <p>
              {locale === "en"
                ? "Order records are retained for 10 years under statutory tax law. Marketing consent remains valid for up to 24 months or until withdrawal. Technical browser storage saves only your shopping bag, wishlist, and preferred language locally."
                : locale === "de"
                  ? "Bestelldaten werden gemäß steuerrechtlicher Vorgaben 10 Jahre aufbewahrt. Marketing-Einwilligungen gelten bis zum Widerruf (max. 24 Monate). Technische Speicherungen betreffen ausschließlich Warenkorb, Wunschliste und gewählte Sprache."
                  : "I dati contrattuali e fiscali sono conservati per 10 anni come previsto dalla normativa vigente. I dati per finalità promozionali sono conservati fino a revoca del consenso (max 24 mesi). Utilizziamo esclusivamente cookie e archiviazione locale tecnica necessaria per carrello, lista dei desideri e lingua selezionata."}
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-semibold text-[#17201a]">
              {locale === "en"
                ? "4. Data Subject Rights (Art. 15–22 GDPR)"
                : locale === "de"
                  ? "4. Betroffenenrechte (Art. 15–22 DSGVO)"
                  : "4. Diritti dell’Interessato (Art. 15–22 GDPR)"}
            </h3>
            <p>
              {locale === "en"
                ? `You may request access, rectification, erasure, restriction, data portability, or object to processing at any time by writing to ${COMPANY_INFO.email}, as well as lodge a complaint with your supervisory authority.`
                : locale === "de"
                  ? `Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch per E-Mail an ${COMPANY_INFO.email} sowie ein Beschwerderecht bei der Datenschutzaufsichtsbehörde.`
                  : `In qualsiasi momento puoi esercitare i diritti di accesso, rettifica, cancellazione (diritto all’oblio), limitazione, portabilità e opposizione scrivendo a ${COMPANY_INFO.email}, oltre a proporre reclamo al Garante per la Protezione dei Dati Personali.`}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

interface CookieBannerProps {
  visible: boolean;
  locale: Locale;
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onOpenPolicy: () => void;
}

export function CookieBanner({
  visible,
  locale,
  onAcceptAll,
  onEssentialOnly,
  onOpenPolicy,
}: CookieBannerProps) {
  if (!visible) return null;
  const t = TRANSLATIONS[locale].gdpr;

  return (
    <div
      role="region"
      aria-label="Cookie e GDPR"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 p-4 bg-[#17201a] text-[#faf8f4] border border-[#34443a] rounded-2xl shadow-2xl space-y-3"
    >
      <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#e5e0d5]">
        <Cookie className="w-4 h-4 text-[#e9cb6b] shrink-0 mt-0.5" />
        <p>{t.bannerText}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onAcceptAll}
          className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[#e9cb6b] text-[#17201a] text-xs font-semibold hover:bg-[#f2da8a] transition-colors"
        >
          {t.acceptAll}
        </button>
        <button
          type="button"
          onClick={onEssentialOnly}
          className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[#3d4f43] bg-[#222d26] text-white text-xs font-medium hover:bg-[#2c3a31] transition-colors"
        >
          {t.essentialOnly}
        </button>
        <button
          type="button"
          onClick={onOpenPolicy}
          className="min-h-[36px] px-2.5 py-1.5 text-xs text-[#e9cb6b] underline underline-offset-4 hover:text-white"
        >
          {t.policyBtn}
        </button>
      </div>
    </div>
  );
}
