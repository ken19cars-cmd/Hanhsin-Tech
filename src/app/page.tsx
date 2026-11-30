import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import MediaLightbox from "@/components/MediaLightbox";
import PptFlow from "@/components/PptFlow";
import { serviceIcons } from "@/components/PptIcons";
import ServiceOrbit from "@/components/ServiceOrbit";
import { company, mediaMotion, serviceShortLabels, services } from "@/lib/site";

const heroTabs: Record<string, [string, string]> = {
  pmis: ["PMIS 工程管理", "PMIS"],
  drawings: ["平面圖說辨識", "圖說"],
  green: ["建築標章評估", "標章"],
  esg: ["企業ESG永續", "ESG"],
  gis: ["GIS 地理資訊", "GIS"],
};

const scenes: { slug: string; image: string; alt: string; kicker: string; line: string }[] = [
  {
    slug: "pmis",
    image: "/services/pmis.jpg",
    alt: "工地人員站在樓板上查看鋼筋與管線",
    kicker: "工程",
    line: "公文、缺失和估驗，收在同一份進度。",
  },
  {
    slug: "drawings",
    image: "/services/drawings.jpg",
    alt: "設計人員在圖桌上量測建築圖說",
    kicker: "圖說",
    line: "平面圖整理成面積、數量和蘊含碳。",
  },
  {
    slug: "green",
    image: "/ads/residence.jpg",
    alt: "集合住宅外牆與陽台",
    kicker: "標章",
    line: "綠建築、能效、低碳，設計階段對得分。",
  },
  {
    slug: "esg",
    image: "/ads/office.jpg",
    alt: "企業辦公室走廊與會議空間",
    kicker: "企業",
    line: "Hang Of ESG（HoESG）把財報與永續指標放在同一塊看板。",
  },
  {
    slug: "gis",
    image: "/hero.jpg",
    alt: "城市高層建築仰角",
    kicker: "基地",
    line: "地籍、地價和都市計畫，從政府資料接進來。",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="ad-hero">
        <Image
          src="/ads/facade.jpg"
          alt="玻璃與金屬外牆的公共建築"
          fill
          priority
          sizes="100vw"
        />
        <div className="ad-hero-shade" />
        <div className="shell ad-hero-copy">
          <div>
            <p className="eyebrow">{company.nameZh}</p>
            <h1>不動產開發與永續管理的應用系統</h1>
          </div>
          <div className="ad-hero-side">
            <p>
              地政資料、平面圖說、工程履約、建築標章和企業 ESG，用自行開發的系統處理。每個數字都能回溯來源。
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/services">
                五大系統應用
              </Link>
              <Link className="btn btn-ghost" href="/contact">
                預約系統展示
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-block ad-scene-sec">
        <div className="shell">
          <div className="section-head left">
            <p className="kicker">系統應用</p>
            <h2>五大系統，多元應用</h2>
          </div>
          <div className="ad-scenes">
            {scenes.map((scene) => {
              const service = services.find((item) => item.slug === scene.slug);
              if (!service) return null;
              return (
                <Link key={scene.slug} className="ad-scene" href={`/services/${scene.slug}`}>
                  <Image src={scene.image} alt={scene.alt} fill sizes="(max-width: 980px) 100vw, 34vw" />
                  <span className="ad-scene-copy">
                    <small>
                      {service.index}　{scene.kicker}
                    </small>
                    <strong>{serviceShortLabels[scene.slug] ?? service.title}</strong>
                    <em>{scene.line}</em>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section home-block">
        <div className="shell">
          <div className="intro-block intro-block-wide">
            <p className="kicker">關於翰欣</p>
            <h2>系統可延伸的應用領域</h2>
            <div className="prose-block">
              <p>
                {company.nameZh}（{company.nameEn}）為{company.group}
                {company.relation}。應用系統涵蓋不動產開發的五個工作面向：以 API
                介接地政謄本、地價與都市計畫等政府資料；由平面圖說產出面積清冊、BIM
                數量與蘊含碳；管理工程履約的公文、查核與估驗；試算綠建築、能效與低碳等標章指標；整理企業
                ESG 揭露，並以 HoESG 儀表板追蹤進度。可依需求單點導入，也能共用同一份案件資料逐步串接。
              </p>
            </div>
          </div>
          <PptFlow
            compact
            aria-label="五大系統應用概覽"
            className="intro-ppt"
            items={services.map((service) => ({
              title: serviceShortLabels[service.slug] ?? service.title,
              icon: serviceIcons[service.slug] ?? "modules",
              href: `/services/${service.slug}`,
            }))}
          />
        </div>
      </section>

      <section className="section home-block home-pair">
        <div className="shell home-pair-grid">
          <div>
            <div className="section-head left">
              <p className="kicker">服務項目</p>
              <h2>五大系統應用</h2>
              <p className="section-desc">依需求單點導入，也可逐步串接成完整流程。</p>
            </div>
            <ServiceOrbit />
          </div>
          <div>
            <div className="section-head left">
              <p className="kicker">系統畫面</p>
              <h2>五個系統的工作介面</h2>
            </div>
            <HeroCarousel
              className="home-carousel"
              slides={services.map((service) => ({
                src: `/hero/concept-${service.slug}.webp`,
                alt: `${service.title}系統概念示意圖`,
                index: service.index,
                title: service.title,
                text: service.short,
                tab: heroTabs[service.slug]?.[0] ?? service.title,
                tabShort: heroTabs[service.slug]?.[1] ?? service.index,
                href: `/services/${service.slug}`,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="section home-block">
        <div className="shell">
          <div className="section-head left">
            <p className="kicker">畫面預覽</p>
            <h2>實際介面參考</h2>
          </div>
          <MediaLightbox
            className="home-preview-grid"
            items={services.slice(0, 3).map((service) => ({
              src: service.image,
              alt: service.imageAlt,
              caption: `${service.title}｜${service.summary}`,
              motion: mediaMotion(service.image),
            }))}
          />
        </div>
      </section>

      <section className="section home-block">
        <div className="shell">
          <div className="cta-panel cta-panel-tech">
            <div>
              <p className="kicker">聯絡我們</p>
              <h2>有需求，歡迎與我們聯繫</h2>
              <p>
                工程管理、標章資料、ESG 揭露、資產評價或基地查詢，歡迎來電或來信。
              </p>
            </div>
            <Link className="btn btn-primary" href="/contact">
              立即聯絡
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
