"use client";

import { useEffect, useState } from "react";

const groups = [
  {
    title: "Kasvohoidot",
    note: "Jokainen kasvohoito alkaa ihon kartoituksella.",
    photo: "/Kasvot.jpg",
    img: "Kasvohoito käynnissä: kädet, naamio tai laite lähikuvassa. Ei kuvapankkikuvaa.",
    items: [
      ["Virkistävä kasvohoito", "55 €", "Alkupuhdistus, kuorinta, pikähieronta, naamio, seerumi sekä loppuvoide kasvoille ja silmänympärysiholle."],
      ["Perusihonpuhdistus", "80 €", "Alkupuhdistus, kuorinta, höyrytys, mekaaninen ihonpuhdistus, kasvoveto, hieronta, naamio, seerumi ja loppuvoide."],
      ["Ultraäänikuorinta", "90 €", "Hellävarainen kuorinta ultraäänellä, sopii myös herkälle iholle."],
      ["Ultraäänikasvohoito", "115 €", "Alkupuhdistus, ultraäänikuorinta, höyrytys, mekaaninen syväpuhdistus, kasvoveto, hieronta, naamio ja seerumi."],
      ["Timanttihionta", "98 €", "Mekaaninen hionta, joka tasoittaa ihon pintaa ja kirkastaa väriä."],
      ["Timanttihionta kasvohoitona", "115 €", "Alkupuhdistus, timanttihionta, höyrytys, mekaaninen syväpuhdistus, kasvoveto, hieronta, naamio ja seerumi."],
      ["AHA-hedelmähappokuorinta 30 %", "135 €", ""],
      ["AHA-hedelmähappokuorinta 40 %", "135 €", ""],
    ],
  },
  {
    title: "Käsihoidot",
    note: "",
    photo: "/Kynnet.jpg",
    img: "Kädet hoidossa tai valmiit kynnet lähikuvassa.",
    items: [["Erikoiskäsihoito", "55 €", "Käsikylpy, kynsien ja kynsinauhojen muotoilu, kuorinta, naamio, hieronta sekä lakkaus."]],
  },
  {
    title: "Vahaus ja sokerointi",
    note: "Sokerointi on hellävaraisempi vaihtoehto herkälle iholle. Karvan pituus vähintään noin 5 mm.",
    photo: "/Vahaus.png",
    img: "Välineet ja sokerimassa siististi aseteltuna. Rauhallinen, kliininen ja puhdas — ei hoitotilannetta.",
    items: [
      ["Sääret", "47 €", ""],
      ["Reidet", "47 €", ""],
      ["Bikinilinja", "39 €", ""],
      ["Kainalot", "39 €", ""],
      ["Kasvot", "47 €", ""],
      ["Sääret, sokerointi", "47 €", ""],
      ["Reidet, sokerointi", "47 €", ""],
      ["Kainalot, sokerointi", "39 €", ""],
      ["Bikinilinja, sokerointi", "39 €", ""],
      ["Brazilian, sokerointi", "55 €", ""],
      ["Brazilian täydellinen, sokerointi", "89 €", ""],
    ],
  },
  {
    title: "Langoitus",
    note: "Karvanpoisto langalla ilman kemikaaleja ja kuumaa vahaa.",
    photo: "/Langoitus.jpg",
    img: "Lanka kädessä työn aikana — tunnistettava ja harvinainen kuva, kannattaa ottaa hyvin.",
    items: [
      ["Koko kasvot", "55 €", ""],
      ["Koko kasvot, ensimmäinen kerta tai runsas karvoitus", "65 €", ""],
      ["Ylähuuli", "20 €", ""],
      ["Kulmat", "20 €", ""],
      ["Leuka", "20 €", ""],
    ],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const nav = document.getElementById("nav");
    const burger = document.getElementById("burger");
    const sheet = document.getElementById("sheet");
    const year = document.getElementById("year");
    const elements = document.querySelectorAll("[data-in], [data-rule], [data-frame]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("vis");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      if (!nav) return;
      const y = window.scrollY;
      nav.classList.toggle("stuck", y > 40);
      nav.classList.toggle("hide", y > 220 && y > (nav.dataset.lastY ? Number(nav.dataset.lastY) : 0));
      nav.dataset.lastY = String(y);
    };

    const closeMenu = () => {
      setMenuOpen(false);
      if (sheet) sheet.classList.remove("open");
      if (burger) {
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
      document.body.style.overflow = "";
    };

    const toggleMenu = (force?: boolean) => {
      const open = force !== undefined ? force : !menuOpen;
      setMenuOpen(open);
      if (sheet) sheet.classList.toggle("open", open);
      if (burger) {
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", String(open));
      }
      document.body.style.overflow = open ? "hidden" : "";
    };

    if (year) year.textContent = new Date().getFullYear().toString();

    window.addEventListener("scroll", onScroll, { passive: true });

    burger?.addEventListener("click", () => toggleMenu());
    sheet?.querySelectorAll("a").forEach((anchor) => {
      anchor.addEventListener("click", () => closeMenu());
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.body.classList.add("ready");
    const timer = window.setTimeout(() => document.body.classList.add("ready"), 400);

    return () => {
      window.removeEventListener("scroll", onScroll);
      burger?.removeEventListener("click", () => toggleMenu());
      document.removeEventListener("keydown", () => closeMenu());
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="nav" id="nav">
        <a className="mark" href="#top" aria-label="Ansari">
          <img src="/Ansari-LOGO.svg" alt="Ansari logo" style={{ width: "130px", height: "auto", display: "block" }} />
        </a>
        <nav className="links" aria-label="Päävalikko">
          <a href="#hoidot">Hoidot</a>
          <a href="#arkana">Tuotteet</a>
          <a href="#yhteys">Yhteystiedot</a>
          <a className="cta" href="#varaus">
            Varaa aika
          </a>
        </nav>
        <button
          className={`burger ${menuOpen ? "open" : ""}`}
          id="burger"
          aria-label="Avaa valikko"
          aria-expanded={menuOpen}
          aria-controls="sheet"
          type="button"
        >
          <i />
          <i />
          <i />
        </button>
      </header>

      <nav className={`sheet ${menuOpen ? "open" : ""}`} id="sheet" aria-label="Mobiilivalikko">
        <a href="#hoidot">Hoidot</a>
        <a href="#arkana">Tuotteet</a>
        <a href="#varaus">Varaa aika</a>
        <a href="#yhteys">Yhteystiedot</a>
      </nav>

      <main id="top">
        <section className="hero">
          <div className="bleed" aria-hidden="true">
            <img src="/Hero.jpg" alt="Kosmetologi Ansari hero" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

          <div className="hero-grid">
            <p className="hero-kicker fade" style={{ ["--i" as string]: 0 }}>
              <span>Diplomikosmetologi</span>
              <span>Oulu</span>
              <span>Vuodesta 2012</span>
            </p>

            <h1 className="hero-word fade" style={{ ["--i" as string]: 1 }}>
              Ansari
            </h1>

            <div className="hero-foot">
              <p className="hero-claim fade" style={{ ["--i" as string]: 2 }}>
                Yksi asiakas kerrallaan. Hoito alkaa aina ihon kartoituksella — mitä iho tarvitsee juuri nyt ja mitä se ei kaipaa lainkaan.
              </p>
              <div className="actions fade" style={{ ["--i" as string]: 3 }}>
                <a className="btn btn--solid" href="#varaus">
                  Varaa aika
                </a>
                <a className="btn btn--quiet" href="#hoidot">
                  Hinnasto
                </a>
              </div>
            </div>
          </div>
          <span className="down" aria-hidden="true" />
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((pass) => (
              <div className="marquee-set" key={pass}>
                {["Kasvohoidot", "Käsihoidot", "Vahaus", "Sokerointi", "Langoitus", "Arkana"].map((word) => (
                  <span key={`${pass}-${word}`}>
                    {word}
                    <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="split" id="minusta">
          <figure className="split-media frame" data-frame>
            <img className="inner" src="/Kasvot.jpg" alt="Kosmetologi Ansari" width={1600} height={2000} style={{ objectFit: "cover" }} />
            <figcaption>Kosmetologi Ansari</figcaption>
          </figure>
          <div className="split-body">
            <p className="label" data-in>
              Kuka sinua hoitaa
            </p>
            <h2 className="mega" data-in>
              Vuodesta 2012,
              <br />
              <em>saman käden jäljellä.</em>
            </h2>
            <p className="lede" style={{ marginTop: "2.4rem" }} data-in>
              Hei! Sinua palvelee Kosmetologi Ansarissa diplomi kosmetologi joka on valmistunut Oulun Kosmetologi koulusta vuonna 2012 erikoistaidollaan.
            </p>
            <p className="nude" style={{ maxWidth: "52ch" }} data-in>
              Varaan jokaiselle asiakkaalle oman ajan, joten et jaa hoitohuonetta etkä huomiota kenenkään kanssa.
            </p>
            <div className="meta">
              <div data-in>
                <strong>2012</strong>
                <span>Vuodesta lähtien</span>
              </div>
              <div data-in style={{ ["--i" as string]: 1 }}>
                <strong>Oulu</strong>
                <span>Rautatienkatu 46</span>
              </div>
              <div data-in style={{ ["--i" as string]: 2 }}>
                <strong>Arkana</strong>
                <span>Hoitotuotteet</span>
              </div>
            </div>
          </div>
        </section>

        <section id="hoidot">
          <div className="head-wide">
            <p className="label" data-in>
              Palvelut ja hinnat
            </p>
            <h2 className="head-word" data-in>
              Palvelut
            </h2>
            <p className="head-note" data-in>
              Kaikki hinnat sisältävät alv:n. Kerro varauksen yhteydessä allergioista ja käytössä olevista ihonhoitotuotteista.
            </p>
          </div>

          {groups.map((group, index) => (
            <article className={`svc ${index % 2 === 1 ? "svc--flip" : ""}`} key={group.title}>
              <div className="svc-media">
                <img src={group.photo} alt={group.title} />
                <span className="svc-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="svc-body">
                <header className="svc-head">
                  <span className="svc-kicker" data-in>
                    {group.items.length} {group.items.length === 1 ? "hoito" : "hoitoa"}
                  </span>
                  <h3 className="svc-title" data-in>
                    {group.title}
                  </h3>
                  {group.note ? (
                    <p className="svc-note" data-in>
                      {group.note}
                    </p>
                  ) : null}
                </header>

                <div className="svc-list">
                  {group.items.map(([name, price, desc]) => (
                    <div className="item" key={`${group.title}-${name}`} data-in>
                      <b>{name}</b>
                      <span className="dots" aria-hidden="true" />
                      <span className="p">{price}</span>
                      {desc ? <small>{desc}</small> : null}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <div className="wrap">
            <div className="terms" data-in>
              <p style={{ margin: 0 }}>
                <b>Varaathan aikasi hyvissä ajoin.</b> Kerro varauksen yhteydessä allergioista ja käytössä olevista ihonhoitotuotteista.
              </p>
              <p style={{ margin: 0 }}>
                <b>Peruttamattomasta ajan varauksesta veloitamme 100%.</b> Peruuta viimeistään edellisenä päivänä.
              </p>
              <p style={{ margin: 0 }}>Palvelut sisältävät 25,5 % alv:n.</p>
            </div>
          </div>
        </section>

        <section className="band quote">
          <div className="bleed" aria-hidden="true">
            <img src="/Hero.jpg" alt="Hoitohuoneen tunnelma" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

          <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
            <p className="quote-line" data-in>
              Kaunis iho syntyy ajan kanssa — ja kestää pidempään.
            </p>
            <cite data-in style={{ ["--i" as string]: 1 }}>
              Kosmetologi Ansari
            </cite>
          </div>
        </section>

        <section className="split split--light split--flip" id="arkana">
          <div className="split-media">
            <img src="/Arkana.png" alt="Arkana-tuotteet" data-in />
          </div>
          <div className="split-body">
            <p className="label" data-in>
              Tuotteet
            </p>
            <img src="/Arkana%20Logo.svg" alt="Arkana logo" className="arkana-logo" data-in />
            <h2 className="mega" data-in>
              Neurokosmetiikan
              <br />
              <em>edelläkävijä.</em>
            </h2>
            <p className="lede" style={{ marginTop: "2.2rem" }} data-in>
                Koe ammattikosmetiikan seuraava sukupolvi! Arkana on neurokosmetiikan edelläkävijä ja kansainvälisesti palkittu hoitolasarja.
              </p>
              <p className="nude" style={{ maxWidth: "48ch" }} data-in>
                Neurokosmetiikassa edistyneet ihonhoidon ainesosat vaikuttavat hermoston välittäjäaineisiin hoitaen uudenlaisella ja tehokkaalla tavalla mm. ikääntymismuutoksia, pigmenttihäiriötä ja ihoärsytystä. Arkana on kehittänyt ainutlaatuisia ammattikosmetiikkatuotteita jo 12 vuoden ajan yhteistyössä lääkäreiden ja kansainvälisten ihonhoidon ammattilaisten kanssa. Arkana on puolalainen ihonhoitobrändi.
              </p>
              <p style={{ marginTop: "2.6rem" }} data-in>
                <a className="btn btn--solid" href="#yhteys">
                  Kysy tuotteista
                </a>
              </p>
          </div>
        </section>

        <section className="band booking" id="varaus">
          <div className="wrap">
            <p className="label" data-in>
              Nettiajanvaraus
            </p>
            <h2 className="head-word" data-in>
              Varaa aika
            </h2>
            <p className="lede nude" style={{ margin: "1.6rem auto 0" }} data-in>
              Varaus onnistuu vuorokauden ympäri. Vahvistus tulee tekstiviestillä.
            </p>
            <div className="booking-mockup" data-in>
              <div className="booking-steps" aria-label="Ajanvarauksen vaiheet">
                <div className="booking-step booking-step--active">
                  <span>1</span>
                  <div>
                    <strong>Palvelu</strong>
                    <small>Valitse</small>
                  </div>
                </div>
                <div className="booking-step">
                  <span>2</span>
                  <div>
                    <strong>Aika</strong>
                    <small>Valitse</small>
                  </div>
                </div>
                <div className="booking-step">
                  <span>3</span>
                  <div>
                    <strong>Tiedot</strong>
                    <small>Syötä</small>
                  </div>
                </div>
                <div className="booking-step">
                  <span>4</span>
                  <div>
                    <strong>Valmis</strong>
                    <small>Vahvistus</small>
                  </div>
                </div>
              </div>

              <div className="booking-layout">
                <div className="booking-list" aria-label="Palvelulista">
                  {[
                    "Leikkaukset",
                    "Värjäykset",
                    "Moniväriraitaiset",
                    "Kampaukset ja meikit",
                    "Ripset/kulmat",
                    "Hiushoidot",
                    "Kasvohoidot",
                    "Kädet/kynnet",
                    "Jalkahoidot",
                    "Vartalohoidot",
                    "Ihokarvojen poisto",
                    "Lajit/tuotteet",
                  ].map((service, index) => (
                    <button type="button" className={`booking-item ${index === 0 ? "selected" : ""}`} key={service}>
                      <span>{service}</span>
                      <span aria-hidden="true">›</span>
                    </button>
                  ))}
                </div>

                <aside className="booking-summary">
                  <p>La-Su sopimuksen mukaan</p>
                  <div className="booking-icon" aria-hidden="true">
                    <svg viewBox="0 0 64 64" role="img" aria-label="Hoidon symboli">
                      <path d="M18 32c0-6 5-11 11-11h6c6 0 11 5 11 11v1c0 6-5 11-11 11h-6c-6 0-11-5-11-11v-1Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M32 20v24M20 32h24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                      <path d="M15 44c1.5 6 6.2 8.8 17 8.8 11.3 0 15.9-2.9 17-8.8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3>Aloita valitsemalla palvelu</h3>
                  <button type="button" className="booking-cta">Jatka valitsemaan aikaa</button>
                </aside>
              </div>
            </div>
            <p style={{ marginTop: "2.6rem" }} data-in>
              <a className="btn" href="tel:0207579170">
                Tai soita 020 757 9170
              </a>
            </p>
          </div>
        </section>

        <hr className="rule" data-rule />

        <section className="band" id="yhteys">
          <div className="wrap">
            <p className="label" data-in>
              Yhteystiedot
            </p>
            <h2 className="head-word" data-in>
              Tervetuloa
            </h2>

            <div className="contact-shell" data-in>
              <form className="contact-form" action="#" method="post">
                <div className="field-row">
                  <label>
                    <span>Nimi</span>
                    <input type="text" name="name" placeholder="Nimi" />
                  </label>
                  <label>
                    <span>Sähköposti</span>
                    <input type="email" name="email" placeholder="Sähköposti" />
                  </label>
                </div>
                <label>
                  <span>Viesti</span>
                  <textarea name="message" rows={5} placeholder="Kerrotko, minkä palvelun haluaisit varata?" />
                </label>
                <button type="submit" className="btn contact-submit">Lähetä viesti</button>
              </form>

              <div className="contact-panel">
                <div className="panel-block">
                  <h4>Puhelin</h4>
                  <p>
                    <a href="tel:0207579170">020 757 9170</a>
                  </p>
                </div>
                <div className="panel-block">
                  <h4>Osoite</h4>
                  <p>
                    Rautatienkatu 46
                    <br />
                    90120 Oulu
                  </p>
                </div>
                <div className="panel-block">
                  <h4>Aukioloajat</h4>
                  <p>
                    Ma–Pe 10–18
                    <br />
                    <span>La–Su sopimuksen mukaan</span>
                  </p>
                </div>
                <div className="panel-block">
                  <h4>Seuraa</h4>
                  <div className="some">
                    <a href="#">Facebook</a>
                    <a href="#">Instagram</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p className="foot-word" aria-hidden="true">
          Ansari
        </p>
        <div className="foot-inner">
          <span>
            <b />
            © <span id="year">2026</span> Kosmetologi Ansari · Oulu
          </span>
          <span>Rautatienkatu 46, 90120 Oulu</span>
          <span>Verkkosivut: Digipaja</span>
        </div>
      </footer>
    </>
  );
}
