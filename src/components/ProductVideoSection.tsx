import { useEffect, useMemo, useState } from "react";
import { Play, Pause, RotateCcw, Film, Clock } from "lucide-react";
import type { Product } from "../data/catalog";
import { ASSETS, getCategoryFallbackImage } from "../data/storeContent";
import { TRANSLATIONS, type Locale } from "../i18n/translations";

interface ProductVideoSectionProps {
  product: Product;
  locale: Locale;
}

interface VideoChapter {
  id: number;
  startSec: number;
  endSec: number;
  title: string;
  caption: string;
  image: string;
  isContain?: boolean;
}

const TOTAL_SECONDS = 45;

export function ProductVideoSection({ product, locale }: ProductVideoSectionProps) {
  const t = TRANSLATIONS[locale].pdp;
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const chapters = useMemo<VideoChapter[]>(() => {
    const isLiqueur = product.categorySlug === "limoncello-e-liquori";
    const isSkincare =
      product.categorySlug === "la-nostra-profumeria" || product.categorySlug === "tessile";
    const catBg = getCategoryFallbackImage(product.categorySlug);

    if (locale === "en") {
      return [
        {
          id: 0,
          startSec: 0,
          endSec: 15,
          title: "01 · Origin on Lake Garda",
          caption: product.hasGardaLemon
            ? `Sun-ripened Lake Garda lemons harvested along the historic stone limonaie for ${product.name}.`
            : `Carefully sourced Italian raw ingredients from the shores of Limone sul Garda.`,
          image: ASSETS.heroLimonaia,
        },
        {
          id: 1,
          startSec: 15,
          endSec: 30,
          title: isLiqueur
            ? "02 · Fra' Luca Slow Infusion"
            : isSkincare
              ? "02 · Botanical Formulation"
              : "02 · Artisan Preparation",
          caption: isLiqueur
            ? "Hand-peeled lemon zest infused slowly at Laboratorio Fra' Luca without artificial colorings."
            : "Small-batch preparation respecting traditional recipes from our 2008 boutique heritage.",
          image: ASSETS.editorialLab,
        },
        {
          id: 2,
          startSec: 30,
          endSec: 45,
          title: isLiqueur
            ? "03 · Serving & Pairing"
            : isSkincare
              ? "03 · Daily Lake Garda Ritual"
              : "03 · At Your Table",
          caption: isLiqueur
            ? "Serve chilled straight from the freezer or pair with citrus pastries and after-dinner desserts."
            : isSkincare
              ? "Fresh Mediterranean citrus notes designed for everyday wellness and sunlit Mediterranean elegance."
              : `Discover ${product.name} delivered with certified shock-proof packaging from Limone sul Garda.`,
          image: product.image || catBg,
          isContain: Boolean(product.image),
        },
      ];
    }

    if (locale === "de") {
      return [
        {
          id: 0,
          startSec: 0,
          endSec: 15,
          title: "01 · Herkunft vom Gardasee",
          caption: product.hasGardaLemon
            ? `Sonnengereifte Zitronen aus den historischen Terrassengärten von Limone sul Garda für ${product.name}.`
            : `Ausgewählte italienische Rohstoffe direkt vom Ufer des Gardasees.`,
          image: ASSETS.heroLimonaia,
        },
        {
          id: 1,
          startSec: 15,
          endSec: 30,
          title: isLiqueur
            ? "02 · Fra' Luca Aufguss"
            : isSkincare
              ? "02 · Botanische Rezeptur"
              : "02 · Handwerkliche Herstellung",
          caption: isLiqueur
            ? "Langsame Mazeration handgeschälter Zitronenschalen im Laboratorio Fra' Luca ohne künstliche Farbstoffe."
            : "Schonende Kleinserien-Produktion nach den traditionellen Rezepten unserer Bottega seit 2008.",
          image: ASSETS.editorialLab,
        },
        {
          id: 2,
          startSec: 30,
          endSec: 45,
          title: isLiqueur
            ? "03 · Eisgekühlter Genuss"
            : isSkincare
              ? "03 · Tägliches Pflegeritual"
              : "03 · Genuss auf dem Tisch",
          caption: isLiqueur
            ? "Eisgekühlt aus dem Gefrierfach servieren oder zu feinem Gebäck kombinieren."
            : `Entdecken Sie ${product.name} mit zertifizierter Bruchsicherheits-Verpackung direkt aus Limone sul Garda.`,
          image: product.image || catBg,
          isContain: Boolean(product.image),
        },
      ];
    }

    return [
      {
        id: 0,
        startSec: 0,
        endSec: 15,
        title: "01 · Raccolta a Limone sul Garda",
        caption: product.hasGardaLemon
          ? `Agrumi coltivati tra le storiche limonaie affacciate sul Lago di Garda per dare carattere a ${product.name}.`
          : `Materie prime selezionate dal nostro territorio gardesano e dai migliori artigiani italiani.`,
        image: ASSETS.heroLimonaia,
      },
      {
        id: 1,
        startSec: 15,
        endSec: 30,
        title: isLiqueur
          ? "02 · Infusione nel Laboratorio Fra’ Luca"
          : isSkincare
            ? "02 · Essenze Botaniche"
            : "02 · Lavorazione Artigianale",
        caption: isLiqueur
          ? "Infusione lenta delle scorze secondo l’antica ricetta del Laboratorio Fra’ Luca, senza aromi artificiali."
          : "Piccoli lotti curati a mano seguendo la tradizione della nostra prima bottega aperta nel 2008.",
        image: ASSETS.editorialLab,
      },
      {
        id: 2,
        startSec: 30,
        endSec: 45,
        title: isLiqueur
          ? "03 · Servizio & Abbinamenti"
          : isSkincare
            ? "03 · Rituale Quotidiano"
            : "03 · A Tavola con El Botegher",
        caption: isLiqueur
          ? "Servilo freddo dal freezer come digestivo o abbinalo ai dolci secchi agli agrumi del Garda."
          : `${product.name}: spedito direttamente da Limone sul Garda con imballaggio protetto certificato.`,
        image: product.image || catBg,
        isContain: Boolean(product.image),
      },
    ];
  }, [locale, product.categorySlug, product.hasGardaLemon, product.image, product.name]);

  useEffect(() => {
    setElapsed(0);
    setIsPlaying(false);
  }, [product.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev >= TOTAL_SECONDS) {
          setIsPlaying(false);
          return TOTAL_SECONDS;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentChapter =
    chapters.find((c) => elapsed >= c.startSec && elapsed < c.endSec) ?? chapters[chapters.length - 1];

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    return `00:${String(s).padStart(2, "0")}`;
  };

  function handleTogglePlay() {
    if (elapsed >= TOTAL_SECONDS) {
      setElapsed(0);
    }
    setIsPlaying((p) => !p);
  }

  return (
    <section className="pt-10 sm:pt-12 border-t border-[#e5e0d5]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-medium text-[#7b5c06] inline-flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5" />
            <span>{t.videoEyebrow}</span>
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#17201a] mt-1">
            {t.videoTitle}
          </h2>
        </div>
        <p className="text-xs text-[#615d52] max-w-md">{t.videoSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* 16:9 Interactive Story Video Stage */}
        <div className="lg:col-span-8 relative aspect-video rounded-2xl overflow-hidden border border-[#dcd5c7] bg-[#141c17] shadow-lg">
          {currentChapter.isContain ? (
            <div className="w-full h-full bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f5f1e7_80%,#ede7d8_100%)] flex items-center justify-center p-8 sm:p-12">
              <img
                src={currentChapter.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className={`max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-[4000ms] ease-out ${
                  isPlaying ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          ) : (
            <img
              src={currentChapter.image}
              alt={currentChapter.title}
              className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out ${
                isPlaying ? "scale-105" : "scale-100"
              }`}
            />
          )}

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0e1510]/90 via-[#0e1510]/25 to-[#0e1510]/20 pointer-events-none"
            aria-hidden="true"
          />

          {/* Top Bar Inside Player */}
          <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-md text-[11px] font-medium text-[#e9cb6b] border border-white/15 truncate">
              {currentChapter.title}
            </span>
            <span className="px-2 py-1 rounded-md bg-black/55 backdrop-blur-md font-mono text-[11px] text-white tabular-nums inline-flex items-center gap-1 shrink-0">
              <Clock className="w-3 h-3 text-[#e9cb6b]" />
              {formatTime(elapsed)} / 00:{TOTAL_SECONDS}
            </span>
          </div>

          {/* Center Play Button when paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={t.videoPlay}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#e9cb6b] text-[#17201a] shadow-2xl flex items-center justify-center hover:scale-105 transition-transform"
            >
              <Play className="w-7 h-7 ml-0.5" fill="currentColor" />
            </button>
          )}

          {/* Bottom Subtitle Caption & Scrubber Controls */}
          <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-5 space-y-3">
            <p className="text-xs sm:text-sm text-white/95 leading-snug max-w-2xl drop-shadow">
              {currentChapter.caption}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="min-h-[34px] px-3 py-1 rounded-lg bg-white/15 backdrop-blur border border-white/25 text-white text-xs font-medium hover:bg-white/25 flex items-center gap-1.5 shrink-0"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? t.videoPause : t.videoPlay}</span>
              </button>

              <input
                type="range"
                min={0}
                max={TOTAL_SECONDS}
                step={0.5}
                value={elapsed}
                aria-label="Timeline video"
                onChange={(e) => setElapsed(Number(e.target.value))}
                className="flex-1 accent-[#e9cb6b] h-1.5 cursor-pointer"
              />

              <button
                type="button"
                onClick={() => {
                  setElapsed(0);
                  setIsPlaying(true);
                }}
                aria-label="Riavvia video"
                className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur border border-white/25 text-white flex items-center justify-center hover:bg-white/25 shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Chapters Playlist Side Column */}
        <div className="lg:col-span-4 bg-white border border-[#e5e0d5] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#615d52]">
              {t.videoChaptersLabel}
            </p>
            <div className="space-y-2.5">
              {chapters.map((ch) => {
                const isActive = currentChapter.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setElapsed(ch.startSec);
                      setIsPlaying(true);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-colors ${
                      isActive
                        ? "bg-[#faf8f4] border-[#17201a] text-[#17201a]"
                        : "bg-white border-[#efece4] text-[#423f37] hover:border-[#cfc7b6]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className={isActive ? "text-[#7b5c06]" : "text-[#17201a]"}>{ch.title}</span>
                      <span className="font-mono text-[11px] text-[#736e63] tabular-nums">
                        {formatTime(ch.startSec)}
                      </span>
                    </div>
                    <p className="text-xs text-[#5c594f] mt-1 line-clamp-2 leading-relaxed">
                      {ch.caption}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[#efece4] text-[11px] text-[#615d52]">
            {product.brandLine} · Limone sul Garda
          </div>
        </div>
      </div>
    </section>
  );
}
