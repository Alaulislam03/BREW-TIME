"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Coffee,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import "./coffee-history-timeline.css";

const chapters = [
  {
    id: "ethiopia",
    number: "01",
    period: "The Beginning",
    era: "Legend · Ethiopia",
    title: "Where the coffee story begins",
    location: "Ethiopian Highlands",
    date: "An origin story",
    label: "LEGEND & ORAL TRADITION",
    description:
      "Salah satu cerita paling terkenal tentang kopi berasal dari Ethiopia. Legenda menceritakan seorang penggembala bernama Kaldi yang memperhatikan kambing-kambingnya menjadi lebih aktif setelah memakan buah merah dari suatu tanaman.",
    detail:
      "Kisah Kaldi tidak dapat dipastikan sebagai peristiwa sejarah. Namun, Ethiopia memang dikenal sebagai salah satu tempat asal tanaman kopi Arabika dan memiliki tradisi kopi yang sangat kuat.",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Biji kopi dan suasana kopi sebagai ilustrasi awal perjalanan kopi",
    caption: "Ethiopia — visual illustration",
  },
  {
    id: "yemen",
    number: "02",
    period: "Coffee Takes Root",
    era: "15th Century · Yemen",
    title: "Coffee becomes part of daily life",
    location: "Yemen · Arabian Peninsula",
    date: "Around the 15th century",
    label: "DOCUMENTED HISTORY",
    description:
      "Jejak sejarah kopi yang lebih terdokumentasi muncul di Yaman. Kopi mulai dibudidayakan dan dikonsumsi, termasuk oleh komunitas sufi yang memanfaatkannya untuk membantu tetap terjaga saat beribadah pada malam hari.",
    detail:
      "Dari Yaman, kebiasaan minum kopi berkembang dan menyebar melalui jaringan perdagangan serta perjalanan masyarakat di kawasan Laut Merah dan sekitarnya.",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Secangkir kopi sebagai ilustrasi tradisi minum kopi",
    caption: "Yemen and the Arabian Peninsula — visual illustration",
  },
  {
    id: "ottoman",
    number: "03",
    period: "A Social Ritual",
    era: "16th–17th Century · Ottoman & Europe",
    title: "The rise of coffeehouses",
    location: "Ottoman cities and Europe",
    date: "16th–17th centuries",
    label: "DOCUMENTED HISTORY",
    description:
      "Kopi berkembang menjadi bagian dari kehidupan sosial. Kedai kopi bermunculan di berbagai kota dalam wilayah Ottoman, menjadi tempat orang berkumpul, berbincang, membaca, dan bertukar gagasan.",
    detail:
      "Pada abad ke-17, kopi semakin dikenal di Eropa. Kedai kopi kemudian berkembang sebagai ruang pertemuan sosial dan intelektual di sejumlah kota.",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Interior kedai kopi sebagai ilustrasi perkembangan coffeehouse",
    caption: "Coffeehouse culture — visual illustration",
  },
  {
    id: "indonesia",
    number: "04",
    period: "A New Chapter",
    era: "1696 onward · Indonesia",
    title: "Coffee finds a home in the archipelago",
    location: "Java, Dutch East Indies",
    date: "1696 and the following years",
    label: "DOCUMENTED HISTORY",
    description:
      "Kopi mulai diperkenalkan ke Jawa melalui jaringan kolonial Belanda. Pengiriman bibit pada 1696 mengalami kegagalan akibat banjir. Pengiriman berikutnya sekitar 1699 menjadi bagian dari awal budidaya kopi yang berhasil di Jawa.",
    detail:
      "Budidaya kopi kemudian meluas ke berbagai wilayah Nusantara. Seiring waktu, Indonesia dikenal dengan keragaman daerah asal dan karakter kopinya, dari Gayo hingga Toraja dan Kintamani.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Secangkir kopi sebagai ilustrasi perjalanan kopi di Indonesia",
    caption: "Indonesia — visual illustration",
  },
  {
    id: "specialty",
    number: "05",
    period: "A New Perspective",
    era: "20th–21st Century · Specialty Coffee",
    title: "Coffee becomes an experience",
    location: "A global coffee culture",
    date: "Modern era",
    label: "THE MODERN COFFEE MOVEMENT",
    description:
      "Kopi modern tidak lagi hanya berbicara tentang minuman. Perhatian semakin besar terhadap asal biji, varietas, proses pascapanen, kualitas panen, tingkat sangrai, dan teknik penyeduhan.",
    detail:
      "Gerakan specialty coffee mendorong konsumen untuk mengenal cerita di balik setiap cangkir. Dari kebun hingga proses brewing, setiap tahap ikut membentuk pengalaman rasa.",
    image:
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Barista menyiapkan kopi sebagai ilustrasi specialty coffee modern",
    caption: "Specialty coffee culture — visual illustration",
  },
];

export default function CoffeeHistoryTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const activeChapter = chapters[activeIndex];

  const changeChapter = (nextIndex: number) => {
    setActiveIndex(Math.max(0, Math.min(chapters.length - 1, nextIndex)));
  };

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: "easeInOut" as const };

  return (
    <section className="cht-section" id="coffee-history">
      <div className="cht-shell">
        <div className="cht-heading">
          <div className="cht-heading-copy">
            <span className="cht-eyebrow">
              <BookOpen size={15} />
              THE STORY OF COFFEE
            </span>

            <h2>
              Every cup has
              <br />
              <em>a story to tell.</em>
            </h2>

            <p>
              Sebelum sampai ke cangkirmu, kopi telah melewati perjalanan
              panjang lintas budaya, wilayah, dan generasi.
            </p>
          </div>

          <div className="cht-heading-mark" aria-hidden="true">
            <Coffee size={42} strokeWidth={1.1} />
            <span>EST. THROUGH TIME</span>
          </div>
        </div>

        <div className="cht-timeline" aria-label="Coffee history chapters">
          <div className="cht-timeline-track" aria-hidden="true">
            <div
              className="cht-timeline-progress"
              style={{
                width: `${(activeIndex / (chapters.length - 1)) * 100}%`,
              }}
            />
          </div>

          {chapters.map((chapter, index) => (
            <button
              className={`cht-timeline-point ${
                activeIndex === index ? "is-active" : ""
              } ${index < activeIndex ? "is-complete" : ""}`}
              key={chapter.id}
              type="button"
              onClick={() => changeChapter(index)}
              aria-current={activeIndex === index ? "step" : undefined}
              aria-label={`Chapter ${chapter.number}: ${chapter.period}`}
            >
              <span className="cht-point-number">{chapter.number}</span>
              <span className="cht-point-title">{chapter.period}</span>
            </button>
          ))}
        </div>

        <div className="cht-story-stage">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              className="cht-story"
              key={activeChapter.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, y: -12 }
              }
              transition={transition}
            >
              <div className="cht-image-wrap">
                <img
                  className="cht-story-image"
                  src={activeChapter.image}
                  alt={activeChapter.imageAlt}
                  loading="lazy"
                />

                <div className="cht-image-overlay" />

                <span className="cht-image-caption">
                  {activeChapter.caption}
                </span>

                <span className="cht-image-chapter">
                  CHAPTER {activeChapter.number}
                </span>
              </div>

              <div className="cht-story-content">
                <div className="cht-story-meta">
                  <span className="cht-story-label">
                    <Sparkles size={13} />
                    {activeChapter.label}
                  </span>
                  <span className="cht-story-date">
                    {activeChapter.date}
                  </span>
                </div>

                <span className="cht-story-era">{activeChapter.era}</span>

                <h3>{activeChapter.title}</h3>

                <div className="cht-location">
                  <MapPin size={15} />
                  {activeChapter.location}
                </div>

                <p className="cht-story-description">
                  {activeChapter.description}
                </p>

                <p className="cht-story-detail">{activeChapter.detail}</p>

                <div className="cht-story-footer">
                  <span>
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(chapters.length).padStart(2, "0")}
                  </span>

                  <div className="cht-navigation">
                    <button
                      type="button"
                      className="cht-nav-button"
                      onClick={() => changeChapter(activeIndex - 1)}
                      disabled={activeIndex === 0}
                      aria-label="Previous chapter"
                    >
                      <ArrowLeft size={18} />
                    </button>

                    <button
                      type="button"
                      className="cht-nav-button cht-nav-next"
                      onClick={() => changeChapter(activeIndex + 1)}
                      disabled={activeIndex === chapters.length - 1}
                      aria-label="Next chapter"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="cht-bottom-note">
          <span className="cht-bottom-line" />
          <p>
            A journey that continues with every origin, every roast,
            and every brew.
          </p>
          <span className="cht-bottom-line" />
        </div>
      </div>
    </section>
  );
}
