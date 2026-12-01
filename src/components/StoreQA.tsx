import { useState, type FormEvent } from "react";
import { ChevronDown, Search, MessageSquarePlus, Check } from "lucide-react";
import type { ProductQuestion } from "../data/storeContent";
import { TRANSLATIONS, type Locale } from "../i18n/translations";
import { GdprConsentBlock } from "./GdprCompliance";

interface StoreQAProps {
  questions: ProductQuestion[];
  locale: Locale;
  onAddQuestion: (q: Omit<ProductQuestion, "id" | "date" | "answeredBy" | "answer">) => void;
  onOpenPolicy: () => void;
}

const QA_CATEGORIES: Array<"Tutte" | ProductQuestion["category"]> = [
  "Tutte",
  "Spedizioni & Vetro",
  "Prodotti & Conservazione",
  "Botteghe & Ritiro",
  "Ordini & Resi",
];

export function StoreQA({ questions, locale, onAddQuestion, onOpenPolicy }: StoreQAProps) {
  const t = TRANSLATIONS[locale].qa;
  const tPdp = TRANSLATIONS[locale].pdp;
  const [selectedCat, setSelectedCat] = useState<"Tutte" | ProductQuestion["category"]>("Tutte");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(questions[0]?.id ?? null);

  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState<ProductQuestion["category"]>("Prodotti & Conservazione");
  const [questionText, setQuestionText] = useState("");
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filtered = questions.filter((item) => {
    const matchesCat = selectedCat === "Tutte" || item.category === selectedCat;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!author.trim() || !questionText.trim() || !gdprAccepted) return;
    onAddQuestion({
      author: author.trim(),
      category,
      question: questionText.trim(),
    });
    setAuthor("");
    setQuestionText("");
    setGdprAccepted(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section id="domande" className="py-14 sm:py-20 border-t border-[#e5e0d5] bg-[#f4f1ea]/70">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#7b5c06] tracking-wide mb-2">
              {t.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#17201a] text-balance leading-[1.1]">
              {t.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#5c594f] mt-4">
              {t.subtitle}
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 p-5 sm:p-6 bg-white border border-[#e5e0d5] rounded-xl space-y-4"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[#17201a]">
                <MessageSquarePlus className="w-4 h-4 text-[#7b5c06]" />
                <span>{t.askHeading}</span>
              </div>

              <div>
                <label htmlFor="qa-author" className="block text-xs font-medium text-[#5c594f] mb-1.5">
                  {tPdp.yourName}
                </label>
                <input
                  id="qa-author"
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Marco B."
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg text-[#17201a] focus:outline-none focus:ring-2 focus:ring-[#17201a]"
                />
              </div>

              <div>
                <label htmlFor="qa-cat" className="block text-xs font-medium text-[#5c594f] mb-1.5">
                  {t.topic}
                </label>
                <select
                  id="qa-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProductQuestion["category"])}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg text-[#17201a] focus:outline-none focus:ring-2 focus:ring-[#17201a]"
                >
                  <option value="Prodotti & Conservazione">Prodotti & Conservazione</option>
                  <option value="Spedizioni & Vetro">Spedizioni & Vetro</option>
                  <option value="Botteghe & Ritiro">Botteghe & Ritiro</option>
                  <option value="Ordini & Resi">Ordini & Resi</option>
                </select>
              </div>

              <div>
                <label htmlFor="qa-text" className="block text-xs font-medium text-[#5c594f] mb-1.5">
                  {tPdp.writeQuestion}
                </label>
                <textarea
                  id="qa-text"
                  required
                  rows={3}
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder={tPdp.writeQuestion}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg text-[#17201a] focus:outline-none focus:ring-2 focus:ring-[#17201a]"
                />
              </div>

              <GdprConsentBlock
                idPrefix="store-qa"
                locale={locale}
                privacyAccepted={gdprAccepted}
                onPrivacyChange={setGdprAccepted}
                onOpenPolicy={onOpenPolicy}
              />

              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors"
              >
                {t.sendBtn}
              </button>

              {submitted && (
                <div className="flex items-center gap-2 text-xs font-medium text-[#1b5e3a] pt-1">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{t.sentMsg}</span>
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#736e63] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg text-[#17201a] focus:outline-none focus:ring-2 focus:ring-[#17201a]"
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-[#eae5da] rounded-xl overflow-x-auto no-scrollbar sm:flex-wrap">
              {QA_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedCat === cat
                      ? "bg-white text-[#17201a] shadow-sm"
                      : "text-[#5c594f] hover:text-[#17201a]"
                  }`}
                >
                  {cat === "Tutte" ? t.all : cat}
                </button>
              ))}
            </div>

            <div className="divide-y divide-[#e5e0d5] bg-white border border-[#e5e0d5] rounded-xl overflow-hidden">
              {filtered.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#5c594f]">
                  {t.empty}
                </div>
              ) : (
                filtered.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-start justify-between gap-3 sm:gap-4 hover:bg-[#faf8f4] transition-colors"
                      >
                        <div>
                          <div className="text-xs text-[#736e63] mb-1">
                            {item.category} · Chiesto da {item.author} · {item.date}
                          </div>
                          <h3 className="font-sans text-[15px] font-semibold text-[#17201a] leading-snug">
                            {item.question}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#5c594f] shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0 text-sm leading-relaxed text-[#423f37]">
                          <p>{item.answer}</p>
                          <p className="text-xs text-[#7b5c06] font-medium mt-2">
                            Risposta verificata · {item.answeredBy}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
