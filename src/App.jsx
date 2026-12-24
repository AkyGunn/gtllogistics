import { useEffect, useState } from 'react'
import './App.css'

const baseUrl = import.meta.env.BASE_URL
const photos = Array.from({ length: 8 }, (_, index) => `${baseUrl}image-${index + 1}.jpeg`)
const products = ['Mléčné výrobky (mléko, sýry, jogurty, máslo)', 'Čerstvé maso a masné výrobky', 'Ryby a mořské plody', 'Ovoce a zelenina', 'Mražené potraviny a polotovary', 'Pekařské a cukrářské výrobky', 'Nápoje a vody', 'Lahůdky a delikatesy']

function Header({ scrolled }) {
  return <header className="navbar">
    <nav aria-label="Hlavní navigace"><a href={`${baseUrl}#home`}>Domů</a><a href={`${baseUrl}about/`}>O nás</a></nav>
    <a className={`brand ${scrolled ? 'brand-scrolled' : ''}`} href={`${baseUrl}#home`} aria-label="GTL Logistics – úvodní stránka">GTL<span>LOGISTICS</span></a>
    <a className="nav-cta" href={`${baseUrl}contact/`}>Kontakt <span>↗</span></a>
  </header>
}

function Footer() {
  return <footer><a className="brand footer-brand" href={`${baseUrl}#home`}>GTL<span>LOGISTICS</span></a><span>© 2026 GTL Logistics</span><a href="#top">Zpět nahoru ↑</a></footer>
}

function Home() {
  return <>
    <main>
      <section className="hero" id="home" style={{ '--hero-image': `url("${photos[4]}")` }}>
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> SPOLEHLIVÁ LOGISTIKA PO CELÉ EVROPĚ</p>
          <h1>Logistika potravin:<br /><em>čerstvost od výrobce až na váš stůl</em></h1>
          <p className="hero-subtitle">Garantujeme přísné dodržování teplotních i hygienických norem.</p>
          <a className="hero-link" href="#food">Naše služby <span>↓</span></a>
        </div>
        <div className="hero-meta"><span>GTL LOGISTICS · POTRAVINÁŘSKÁ PŘEPRAVA</span></div>
        <div className="scroll-mark"><span /> POSUŇTE DOLŮ</div>
      </section>
      <section className="food-intro" id="food">
        <div className="section-label"><span>01</span> PŘEPRAVA POTRAVIN</div>
        <div><h2>Čerstvost<br /><em>na každé trase.</em></h2><p>Garantujeme přísné dodržování teplotních i hygienických norem. S námi vaše potraviny dorazí vždy čerstvé, bezpečné a neporušené.</p><p className="food-history">Od roku 2003 se specializujeme na chladírenskou a mrazírenskou přepravu potravinářských produktů po celé Evropě.</p></div>
      </section>
      <section className="temperature-band"><div><span className="small-label">TEPLOTNÍ REŽIMY PRO POTRAVINY</span><h2>Stabilní teplota<br />pro každý <em>náklad.</em></h2></div><div className="temp-range"><strong>-25°C <span>→</span> +25°C</strong><p>Naše agregáty udržují teplotu od -25°C do +25°C. Díky vícezónovému chlazení přepravujeme současně produkty s různými teplotními požadavky.</p></div></section>
      <section className="food-details">
        <article className="food-card standards"><span className="detail-number">02 / BEZPEČNOST A HYGIENA</span><h3>Dodržujeme<br /><em>nejpřísnější standardy.</em></h3><p>Mezinárodní přepravu zkazitelných potravin řídí přísná legislativa. Jsme signatáři Dohody ATP a naše procesy splňují všechny hygienické požadavky EU.</p></article>
        <article className="food-card monitoring"><span className="detail-number">03 / MODERNÍ TECHNOLOGIE</span><h3>Kontrola teploty<br />v každém okamžiku.</h3><p>Naše chladírenské návěsy jsou vybaveny sofistikovanými systémy. Kontinuální monitoring teploty probíhá prostřednictvím senzorů rozmístěných v nákladovém prostoru. Data zaznamenáváme v pravidelných intervalech a jsou dostupná vám i našemu dispečinku přes online platformu. Při překročení nastavených limitů systém automaticky generuje upozornění.</p></article>
      </section>
      <section className="products-section"><div className="section-label"><span>04</span> CO PRO VÁS PŘEPRAVUJEME</div><div className="products-copy"><h2>Každá kategorie<br /><em>má svá specifika.</em></h2><p>Každá kategorie potravin má svá specifika. Maso a masné výrobky přepravujeme při 0–4°C s maximální hygienou. Mléčné výrobky chráníme před otřesy. U ovoce a zeleniny regulujeme atmosféru a sledujeme etylen.</p><ul>{products.map((product, index) => <li key={product}><span>0{index + 1}</span>{product}</li>)}</ul></div></section>
      <section className="sandach-section"><span className="detail-number">05 / SPECIALIZOVANÁ PŘEPRAVA</span><div><h2>Přeprava SANDACH<br /><em>kategorie 3</em></h2><p>Vedle standardní přepravy potravin zajišťujeme také logistiku vedlejších produktů živočišného původu (SANDACH) kategorie 3. Jedná se o materiály, které byly původně určeny pro lidskou spotřebu, ale z komerčních nebo technických důvodů jsou přesměrovány k dalšímu zpracování – například do výroby krmiv nebo technických produktů.</p></div></section>
      <section className="visuals" aria-label="Fotografie GTL Logistics">{photos.map((photo, index) => <figure key={photo}><img src={photo} alt={`GTL Logistics – fotografie ${index + 1}`} loading="lazy" /><figcaption>GTL / {String(index + 1).padStart(2, '0')}</figcaption></figure>)}</section>
      <section className="contact" id="contact"><div className="section-label"><span>06</span> KONTAKT</div><h2>Naplánujme společně další trasu.</h2><a href={`${baseUrl}contact/`} className="contact-link">Napište nám <span>↗</span></a></section>
    </main>
    <Footer />
  </>
}

function About() {
  return <>
    <main className="about-page about-simple" id="top">
      <section className="about-story">
        <p className="eyebrow"><span /> O SPOLEČNOSTI GTL</p>
        <h1>GTL - Váš partner v logistice <em>od roku 1993</em></h1>
        <div className="about-copy-section"><h2>Původ názvu GTL</h2><p>Zkratka GTL vychází z původního názvu Greek Transport and Logistic. Řecko bylo v názvu jelikož zakladatelé společnosti pocházeli z této slunné země a v roce 1993, kdy společnost založili, se orientovali primárně na řešení realizací přeprav tímto směrem.</p></div>
        <div className="about-copy-section"><h2>Naše působení na Balkáně</h2><p>Postupem času se k této destinaci přidávaly další balkánské země jako Turecko, Bulharsko, Rumunsko a Srbsko. Ve všech těchto zemích máme své pobočky a partnerské společnosti, díky kterým dokážeme zajistit komplexní logistické služby pro celý Balkán. Není tak pro nás problém realizovat přepravu jednoho kartonu využitím našich sběrných linek, několik palet formou dokládky, nebo celokamionové přepravy.</p></div>
        <div className="about-copy-section"><h2>Logistika po celé Evropě</h2><p>V současnosti již naše firma nabízí přepravy do všech evropských zemí, vnitrostátní přepravy, skladovací služby v našem vlastním skladu v Nehvizdech o rozloze 8 000 m2, přepravy zboží nebezpečné povahy, celní služby, přepravy nadrozměrných zásilek, organizaci konvojových přeprav, komplexní služby pojištění, a to vše pod certifikací ISO 90001. Díky naší rozsáhlé síti partnerů a skladů po celé Evropě pro vás umíme propojit nejen Českou republiku s ostatními zeměmi, ale zajistit i přepravy mezi dvěma zcela odlišnými regiony. Dle našeho logistického pokrytí pak záleží, jaká služba je dostupná pro konkrétní destinace (sběrná linka, dokládka či celovůz).</p></div>
        <div className="about-copy-section"><h2>Fair play logistics</h2><p>Věříme, že detaily tvoří rozdíl v kvalitě podnikání každé společnosti. Napříč všemi našimi službami se snažíme vždy zaměřovat na detaily, které přinesou našim zákazníkům pozitivní změnu. Tím, že využijte našich dlouholetých zkušeností v oblasti logistiky a budete těžit z široké škály našich odborných znalostí, budete se moci plně zaměřit na hlavní činnost vašeho podnikání. Jsme přesvědčeni, že společně s férovým přístupem, který je nedílnou součástí naší filozofie – Fair play logistics, je to ta nejlepší cesta pro naše zákazníky a jejich rozvoj..</p></div>
        <p className="about-signoff">Těšíme se na spolupráci.</p>
      </section>
    </main>
    <Footer />
  </>
}
function Contact() {
  return <>
    <main className="contact-page" id="top">
      <section className="contact-details">
        <div className="contact-columns">
          <div className="contact-group"><h3>Kontakt</h3><a href="mailto:info@gtllogistics.cz">info@gtllogistics.cz</a><a href="mailto:obchod@gtllogistics.cz">obchod@gtllogistics.cz</a><a href="mailto:marie.korani@gtllogistics.cz">marie.korani@gtllogistics.cz</a><a href="tel:+420607015869">(+420) 607 015 869</a></div>
          <div className="contact-group"><h3>Adresa a kontaktní údaje</h3><p>Řecká 1107<br />250 81, Nehvizdy<br />Česká Republika</p></div>
          <div className="contact-group"><h3>Identifikační údaje</h3><p>IČ: 48534668<br />DIČ: CZ48534668</p></div>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
function App() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const path = window.location.pathname.toLowerCase().replace(/\/$/, '')
  const isAbout = path.endsWith('/about') || path.endsWith('/o-nas')
  const isContact = path.endsWith('/contact') || path.endsWith('/kontakt')
  return <div id="top"><Header scrolled={scrolled} />{isContact ? <Contact /> : isAbout ? <About /> : <Home />}</div>
}

export default App












