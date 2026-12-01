import { useState, type FormEvent } from "react";
import { X, User, LogOut, Package, Heart, MapPin, Check } from "lucide-react";
import { TRANSLATIONS, type Locale } from "../i18n/translations";
import { GdprConsentBlock } from "./GdprCompliance";

export interface CustomerAccount {
  name: string;
  email: string;
  city: string;
}

interface AccountModalProps {
  isOpen: boolean;
  locale: Locale;
  account: CustomerAccount | null;
  wishlistCount: number;
  onClose: () => void;
  onLogin: (acc: CustomerAccount) => void;
  onLogout: () => void;
  onOpenWishlist: () => void;
  onOpenPolicy: () => void;
}

export function AccountModal({
  isOpen,
  locale,
  account,
  wishlistCount,
  onClose,
  onLogin,
  onLogout,
  onOpenWishlist,
  onOpenPolicy,
}: AccountModalProps) {
  const t = TRANSLATIONS[locale].account;
  const [mode, setMode] = useState<"login" | "register" | "reset">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [marketingAccepted, setMarketingAccepted] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (mode === "reset") {
      if (!gdprAccepted) return;
      setResetSent(true);
      return;
    }
    if (mode === "register" && !gdprAccepted) return;
    if (!email.trim()) return;
    const derivedName =
      name.trim() ||
      email
        .split("@")[0]
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());

    onLogin({
      name: derivedName,
      email: email.trim(),
      city: city.trim() || "Limone sul Garda",
    });
    setPassword("");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Account El Botegher"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md max-h-[90vh] overflow-y-auto bg-[#faf8f4] border border-[#e5e0d5] rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 bg-white border-b border-[#e5e0d5]">
          <div className="flex items-center gap-2.5">
            <User className="w-5 h-5 text-[#7b5c06]" strokeWidth={1.8} />
            <h2 className="font-editorial text-2xl font-semibold text-[#17201a]">
              {account ? t.myAccount : t.customerArea}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.customerArea}
            className="w-9 h-9 rounded-lg border border-[#e5e0d5] flex items-center justify-center text-[#17201a] hover:bg-[#f2efe8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {account ? (
          <div className="p-6 space-y-5">
            <div className="p-4 bg-white border border-[#e5e0d5] rounded-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#17201a] text-[#e9cb6b] font-editorial text-xl font-semibold flex items-center justify-center shrink-0">
                {account.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-[#17201a] truncate">
                  {account.name}
                </h3>
                <p className="text-xs text-[#615d52] truncate">{account.email}</p>
                <p className="text-xs text-[#7b5c06] mt-0.5 inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{account.city}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenWishlist();
                }}
                className="p-4 bg-white border border-[#e5e0d5] rounded-xl text-left hover:border-[#17201a] transition-colors"
              >
                <Heart className="w-4 h-4 text-[#7b5c06] mb-2" />
                <div className="text-sm font-semibold text-[#17201a] tabular-nums">
                  {TRANSLATIONS[locale].wishlist.title} ({wishlistCount})
                </div>
                <p className="text-xs text-[#615d52] mt-0.5">{t.wishlistCard}</p>
              </button>

              <div className="p-4 bg-white border border-[#e5e0d5] rounded-xl text-left">
                <Package className="w-4 h-4 text-[#7b5c06] mb-2" />
                <div className="text-sm font-semibold text-[#17201a]">GARDA5</div>
                <p className="text-xs text-[#615d52] mt-0.5">{t.couponCardDesc}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-[#dcd5c7] bg-white text-sm font-medium text-[#17201a] hover:bg-[#f2efe8] flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.logout}</span>
            </button>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {mode !== "reset" && (
              <div className="flex p-1 bg-[#eae5da] rounded-lg">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors ${
                    mode === "login" ? "bg-white text-[#17201a] shadow-sm" : "text-[#5c594f]"
                  }`}
                >
                  {t.signIn}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors ${
                    mode === "register" ? "bg-white text-[#17201a] shadow-sm" : "text-[#5c594f]"
                  }`}
                >
                  {t.register}
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === "register" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={TRANSLATIONS[locale].pdp.yourName}
                    className="min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
                  />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={TRANSLATIONS[locale].pdp.city}
                    className="min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
                  />
                </div>
              )}

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email *"
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
              />

              {mode !== "reset" && (
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password *"
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
                />
              )}

              {mode !== "login" && (
                <GdprConsentBlock
                  idPrefix="account-form"
                  locale={locale}
                  privacyAccepted={gdprAccepted}
                  onPrivacyChange={setGdprAccepted}
                  showMarketing={mode === "register"}
                  marketingAccepted={marketingAccepted}
                  onMarketingChange={setMarketingAccepted}
                  onOpenPolicy={onOpenPolicy}
                />
              )}

              {mode === "reset" && resetSent && (
                <p className="text-xs text-[#1b5e3a] flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{t.resetSent}</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors"
              >
                {mode === "login"
                  ? t.signIn
                  : mode === "register"
                    ? t.createAccount
                    : t.sendReset}
              </button>
            </form>

            <div className="text-center pt-1">
              {mode === "login" ? (
                <button
                  type="button"
                  onClick={() => {
                    setMode("reset");
                    setResetSent(false);
                  }}
                  className="text-xs text-[#5c594f] underline underline-offset-4 hover:text-[#17201a]"
                >
                  {t.forgotPwd}
                </button>
              ) : mode === "reset" ? (
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="text-xs text-[#5c594f] underline underline-offset-4 hover:text-[#17201a]"
                >
                  {t.backToLogin}
                </button>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
