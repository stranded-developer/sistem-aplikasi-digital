import { Motion } from "@/components/motion";
import { Cursor } from "@/components/cursor";
import { Preloader } from "@/components/preloader";
import { Work } from "@/components/work";
import { Ticker } from "@/components/ticker";
import { FitText } from "@/components/fit-text";
import { Capabilities } from "@/components/capabilities";
import {
  BUILDS,
  CONTACT,
  MORE_PROJECTS,
  OTHER_INTEGRATIONS,
  PAYMENTS,
  PROJECTS,
  SERVICES,
  SHOW_TEAM,
  SITE_URL,
  STACK_ROWS,
} from "@/content/site";

function Line({ children }: { children: React.ReactNode }) {
  return (
    <span className="line">
      <span className="line-in">{children}</span>
    </span>
  );
}

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PT Sistem Aplikasi Digital",
  alternateName: ["Sistem Aplikasi Digital", "SAD"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  description:
    "Software house end-to-end di Jakarta: ERP, LMS, aplikasi POS, platform booking, chatbot AI, HRIS, SaaS multi-tenant, dan integrasi payment gateway untuk bisnis di Indonesia dan Australia.",
  email: CONTACT.email,
  telephone: "+62-858-3333-9997",
  address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
  areaServed: ["ID", "AU"],
  knowsAbout: ["ERP", "POS", "SaaS multi-tenant", "Payment gateway", "Midtrans", "Xendit", "Stripe", "AI chatbot", "Kubernetes"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD).replace(/</g, "\\u003c") }}
      />
      <Preloader />
      <Cursor />
      <Motion />

      <header className="nav" data-nav>
        <a href="#top" className="nav-brand" aria-label="PT Sistem Aplikasi Digital">
          <span className="nav-mark" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="nav-word">Sistem Aplikasi Digital</span>
        </a>
        <nav className="nav-links" aria-label="Utama">
          <a href="#karya">Karya</a>
          <a href="#layanan">Layanan</a>
          <a href="#integrasi">Integrasi & Stack</a>
          {SHOW_TEAM && <a href="#tim">Tim</a>}
        </nav>
        <div className="nav-meta">
          <span className="nav-loc">
            <i className="dot" /> Jakarta, ID
          </span>
          <a href="#kontak" className="nav-cta" data-magnetic>
            <span>Mulai proyek</span>
            <span className="nav-cta-dot" aria-hidden>
              ↗
            </span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-top">
              <p className="eyebrow" data-fade>
                PT Sistem Aplikasi Digital — software house end-to-end
              </p>
              <div className="hero-caps" data-fade>
                <Capabilities />
              </div>
            </div>

            <h1 className="hero-title" data-split>
              <Line>
                Kami bangun <span className="hl">sistemnya.</span>
              </Line>
              <Line>Anda besarkan bisnisnya.</Line>
            </h1>

            <div className="hero-foot">
              <div className="hero-build" data-fade>
                <p className="hero-build-line">
                  <span className="muted">Kami membangun</span> <Ticker items={BUILDS} />
                </p>
                <p className="hero-lede">
                  Sistem skala menengah yang rumit — dari ERP terintegrasi Coretax sampai chatbot AI di WhatsApp —
                  dirancang, dibangun, dan dijalankan oleh tim engineer kami untuk bisnis di Indonesia dan Australia.
                </p>
              </div>
              <div className="hero-stats" data-fade>
                <div>
                  <b data-count="20" data-suffix="+">
                    20+
                  </b>
                  <span>proyek besar</span>
                </div>
                <div>
                  <b>ID·AU</b>
                  <span>klien 2 negara</span>
                </div>
                <div>
                  <b data-count="100" data-suffix="%">
                    100%
                  </b>
                  <span>dikerjakan in-house</span>
                </div>
              </div>
            </div>
            <ul className="hero-chips" data-fade>
              {BUILDS.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden data-marquee>
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div className="marquee-group" key={k}>
                {[...PROJECTS.map((p) => p.name), ...MORE_PROJECTS.map((p) => p.name)].map((m) => (
                  <span key={m}>
                    {m} <i>✳</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* WORK */}
        <section id="karya" className="work">
          <div className="work-head">
            <p className="eyebrow">Karya terpilih · 2025—2026</p>
            <h2 className="section-title" data-split>
              <Line>Live di produksi,</Line>
              <Line>
                lihat <span className="hl">sendiri.</span>
              </Line>
            </h2>
            <p className="work-sub" data-fade>
              Rekaman layar dari sistem yang sedang berjalan di produksi. Tekan ⤢ untuk menonton layar penuh.
            </p>
          </div>

          <Work />

          <div className="more">
            <div className="more-head">
              <p className="eyebrow">Dan masih banyak lagi</p>
              <p className="more-note">Proyek lain yang sedang berjalan maupun sudah rilis.</p>
            </div>
            <ul className="more-list">
              {MORE_PROJECTS.map((m, i) => (
                <li key={m.name} style={{ "--c": m.color } as React.CSSProperties} data-reveal>
                  <span className="more-i">{String(i + 8).padStart(2, "0")}</span>
                  <span className="more-name">{m.name}</span>
                  <span className="more-tag">{m.tag}</span>
                  <span className="more-detail">{m.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SERVICES */}
        <section id="layanan" className="services">
          <div className="services-head">
            <p className="eyebrow">Keahlian</p>
            <h2 className="section-title" data-split>
              <Line>Apa yang</Line>
              <Line>
                kami <span className="hl">kerjakan.</span>
              </Line>
            </h2>
          </div>
          <ol className="svc-list">
            {SERVICES.map((s) => (
              <li className="svc" key={s.n} data-reveal>
                <span className="svc-n">{s.n}</span>
                <h3 className="svc-title">{s.title}</h3>
                <p className="svc-body">{s.body}</p>
                <div className="svc-tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* INTEGRATIONS + STACK (one section) */}
        <section id="integrasi" className="pay">
          <div className="pay-head">
            <p className="eyebrow eyebrow-dark">Integrasi & teknologi</p>
            <h2 className="section-title" data-split>
              <Line>Dari checkout</Line>
              <Line>
                sampai <span className="hl">cloud.</span>
              </Line>
            </h2>
            <p className="pay-sub" data-fade>
              Fokus kami di ekosistem pembayaran Indonesia — QRIS, virtual account, dan e-wallet melalui Midtrans
              dan Xendit — dengan Stripe untuk klien global. Di belakangnya: stack 2026 yang dipilih dengan alasan,
              multi-tenant sejak hari pertama.
            </p>
          </div>

          <div className="pay-body">
            <div className="pay-grid">
              {PAYMENTS.map((p, i) => (
                <div className="pay-tile" key={p.name} data-reveal>
                  <span className="pay-i">{String(i + 1).padStart(2, "0")}</span>
                  <b className="pay-name">{p.name}</b>
                  <span className="pay-note">{p.note}</span>
                </div>
              ))}
            </div>

            <div className="stack" id="teknologi">
              <div className="pay-flow" aria-hidden>
                <span>Checkout</span>
                <i />
                <span>Gateway</span>
                <i />
                <span>Webhook</span>
                <i />
                <span>Ledger</span>
              </div>
              <div className="tech-rows">
                {STACK_ROWS.map((row, r) => (
                  <div className="tech-row" key={row.label} data-marquee>
                    <span className="tech-label">{row.label}</span>
                    <div className="tech-mask">
                      <div className={`tech-track ${r % 2 ? "rev" : ""}`}>
                        {[0, 1].map((k) => (
                          <div className="tech-group" key={k} aria-hidden={k === 1}>
                            {row.items.map((it) => (
                              <span key={it}>{it}</span>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="chips">
                {OTHER_INTEGRATIONS.map((o) => (
                  <span key={o}>{o}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TEAM: hidden until photos/names are ready (SHOW_TEAM in content/site.ts) */}
        {SHOW_TEAM && (
        <section id="tim" className="team">
          <div className="team-head">
            <p className="eyebrow">Kepemimpinan</p>
            <h2 className="section-title" data-split>
              <Line>Orang di balik</Line>
              <Line>
                <span className="hl">sistemnya.</span>
              </Line>
            </h2>
          </div>
          <div className="team-grid">
            {[
              { role: "Direktur", name: "Nama Direktur" },
              { role: "Komisaris", name: "Nama Komisaris" },
            ].map((m, i) => (
              <figure className="person" key={m.role} data-reveal>
                <div className="portrait">
                  <div className="portrait-ph" aria-hidden>
                    <span className="portrait-n">{String(i + 1).padStart(2, "0")}</span>
                    <svg viewBox="0 0 100 120" className="silhouette">
                      <circle cx="50" cy="42" r="20" />
                      <path d="M10 120c0-26 18-44 40-44s40 18 40 44z" />
                    </svg>
                    <span className="portrait-label">Foto segera hadir</span>
                  </div>
                </div>
                <figcaption>
                  <span className="person-role">{m.role}</span>
                  <span className="person-name">{m.name}</span>
                </figcaption>
              </figure>
            ))}
            <div className="team-copy" data-reveal>
              <p>
                Di belakang mereka, tim engineer full-stack, mobile, dan DevOps yang terbiasa memegang produk dari
                desain database sampai on-call produksi.
              </p>
              <ul>
                <li>Full-stack web & SaaS</li>
                <li>Mobile native Android & iOS</li>
                <li>Cloud, DevOps & Kubernetes</li>
                <li>Payment & integrasi sistem</li>
                <li>AI engineering</li>
              </ul>
            </div>
          </div>
        </section>
        )}

        {/* CONTACT */}
        <section id="kontak" className="contact">
          <p className="eyebrow eyebrow-dark">Kontak</p>
          <h2 className="contact-title" data-split>
            <Line>Punya ide?</Line>
            <Line>
              Mari <span className="hl">bangun.</span>
            </Line>
          </h2>
          <a className="contact-cta" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
            <span className="contact-cta-fill" aria-hidden />
            <span className="contact-cta-label">
              <span className="contact-cta-kicker">Langsung ke tim engineer</span>
              <span className="contact-cta-text">Chat via WhatsApp</span>
            </span>
            <span className="contact-cta-arrow" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 18L18 6M8 6h10v10" />
              </svg>
            </span>
          </a>
          <div className="contact-row">
            <div className="contact-lines">
              <a href={`mailto:${CONTACT.email}`}>
                <span className="lbl">Email</span>
                {CONTACT.email}
              </a>
              <a href={CONTACT.phoneHref}>
                <span className="lbl">Telepon / WA</span>
                {CONTACT.phone}
              </a>
              <span>
                <span className="lbl">Melayani</span>
                Indonesia · Australia
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <span>© 2026 PT Sistem Aplikasi Digital</span>
          <span>Dibuat di Indonesia, untuk dunia.</span>
          <a href="#top">Kembali ke atas ↑</a>
        </div>
        <FitText className="footer-word">SISTEM APLIKASI DIGITAL</FitText>
      </footer>
    </>
  );
}
