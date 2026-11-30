import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpLeft,
  ChevronDown,
  ExternalLink,
  Gem,
  Globe2,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { categories, officialLogoUrl, stores, type Category, type Store } from './data';

const messengerUrl = 'https://m.me/wadyelNeel';
// const phoneNumber = '01116326894';
// const phoneUrl = `tel:${phoneNumber}`;
// const whatsappUrl = `https://wa.me/201116326894?text=${encodeURIComponent('مرحباً، أريد الاستفسار عن منتجات وفروع مجموعة وادي النيل')}`;

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand-lockup ${compact ? 'brand-lockup--compact' : ''}`} href="#top" aria-label="مجموعة وادي النيل التجارية الرئيسية">
      <span className="brand-lockup__mark" aria-hidden="true"><Gem size={compact ? 16 : 19} strokeWidth={1.5} /></span>
      <span>
        <strong className="brand-lockup__arabic">مجموعة وادي النيل التجارية </strong>
        {!compact && <span className="brand-lockup__english">Wady El Neel Group</span>}
      </span>
    </a>
  );
}

function OfficialLogo({ className = '' }: { className?: string }) {
  const fallback = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.display = 'none';
    event.currentTarget.nextElementSibling?.classList.add('is-visible');
  };

  return (
    <div className={`official-logo ${className}`}>
      <img src={officialLogoUrl} alt="الشعار الرسمي لمجموعة وادي النيل التجارية" onError={fallback} />
      <div className="official-logo__fallback" aria-label="Official logo placeholder">
        <span>Wady El Neel</span>
        <small>official logo</small>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function StoreCard({ store }: { store: Store }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="store-card">
      <div className={`store-card__visual ${store.visual} ${imageFailed ? '' : 'store-card__visual--has-image'}`}>
        <span className="store-card__number">{store.number}</span>
        {imageFailed ? (
          <div className="store-card__placeholder">
            <span className="placeholder-line" />
            <span>صورة الفرع قريباً</span>
            <small>Branch image placeholder</small>
            {store.image.includes('facebook.com/photo/') && (
              <a className="store-card__photo-link" href={store.image} target="_blank" rel="noreferrer">
                مشاهدة الصورة على فيسبوك <ExternalLink size={11} />
              </a>
            )}
          </div>
        ) : (
          <img className="store-card__image" src={store.image} alt={`صورة ${store.name}`} onError={() => setImageFailed(true)} />
        )}
        <span className="store-card__corner" aria-hidden="true"><ArrowUpLeft size={22} strokeWidth={1.25} /></span>
      </div>
      <div className="store-card__body">
        <div>
          <p className="store-card__name">{store.name}</p>
          <p className="store-card__english">{store.englishName}</p>
          {store.note && <p className="store-card__note">{store.note}</p>}
        </div>
        <div className="store-card__actions">
          <a href={store.facebook} target="_blank" rel="noreferrer" aria-label={`Open Facebook for ${store.englishName}`}>
            <Globe2 size={15} strokeWidth={1.8} />
            Facebook
            <ExternalLink size={13} strokeWidth={1.8} />
          </a>
          <a href={store.maps} target="_blank" rel="noreferrer" aria-label={`Open Google Maps for ${store.englishName}`}>
            <MapPin size={15} strokeWidth={1.8} />
            Maps
            <ExternalLink size={13} strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </article>
  );
}

function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="category-card">
      <div className="category-card__image-wrap">
        <img src={category.image} alt={category.title} className="category-card__image" loading="lazy" />
        <span className="category-card__index">{category.accent}</span>
        <span className="category-card__arrow"><ArrowLeft size={17} strokeWidth={1.5} /></span>
      </div>
      <div className="category-card__body">
        <p>{category.arabic}</p>
        <span>{category.title}</span>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" dir="rtl">
      <div className="top-rule" aria-hidden="true" />
        <header className="site-header">
        <a className="header-mark" href="#top" aria-label="مجموعة وادي النيل التجارية الرئيسية"><span>1948</span><small>EST.</small></a>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Primary navigation">
          <a href="#top" onClick={closeMenu}>الرئيسية <span>Home</span></a>
          <a href="#story" onClick={closeMenu}>قصتنا <span>Our story</span></a>
          <a href="#stores" onClick={closeMenu}>فروعنا <span>Our stores</span></a>
          <a href="#categories" onClick={closeMenu}>تشكيلتنا <span>Collection</span></a>
          <a href="#contact" onClick={closeMenu}>تواصل معنا <span>Contact</span></a>
        </nav>
        <a className="header-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={16} strokeWidth={1.7} />
          <span>واتساب</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((current) => !current)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero__ornament hero__ornament--top" aria-hidden="true"><span>نِشتري بثقة</span><i /></div>
          <div className="hero__copy">
            <div className="hero__eyebrow"><span className="eyebrow-dot" /> حكاية مصرية من 1948 <span className="eyebrow-line" /></div>
            <p className="hero__arabic-label">مجموعة وادي النيل التجارية</p>
            <h1>أسعار زمان<br /><em>لسه ليها مكان.</em></h1>
            <p className="hero__lead">من أول قطعة لآخر لمسة في البيت، بنجمعلكم اختيارات تحبّوها وأسعار تفضل قريبة منكم.</p>
            <p className="hero__supporting">Wady El Neel Group <span>—</span> a trusted Egyptian retail story since 1948.</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#stores">اكتشفوا فروعنا <ArrowLeft size={17} strokeWidth={1.6} /></a>
              <a className="button button--ghost" href="#contact">تواصلوا معانا <ArrowDownLeft size={16} strokeWidth={1.6} /></a>
            </div>
            <div className="hero__meta">
              <div><span className="hero__meta-mark">✦</span><span>ثقة بتتوارث</span></div>
              <div><span className="hero__meta-mark">✦</span><span>تنوع لكل بيت</span></div>
              <div><span className="hero__meta-mark">✦</span><span>قيمة تستمر</span></div>
            </div>
          </div>
          <div className="hero__art" aria-label="Wady El Neel Group heritage brand artwork">
            <div className="hero__art-orbit hero__art-orbit--one" />
            <div className="hero__art-orbit hero__art-orbit--two" />
            <div className="hero__seal">
              <div className="hero__seal-inner"><span>EST.</span><strong>1948</strong><small>OUR STORY</small></div>
            </div>
            <div className="hero__logo-card"><OfficialLogo /><span>الاسم اللي كبرنا معاه </span></div>
            <div className="hero__art-note hero__art-note--top"><span>01</span><b>TRUST</b><i /></div>
            <div className="hero__art-note hero__art-note--bottom"><span>02</span><b>VALUE</b><i /></div>
            <div className="hero__art-arch" aria-hidden="true"><span /><span /><span /></div>
          </div>
          <div className="hero__ornament hero__ornament--bottom" aria-hidden="true"><i /><span>لِكل بيت حكاية</span></div>
        </section>

        <section className="story-strip">
          <div className="story-strip__inner">
            <span className="story-strip__seal"><Gem size={17} strokeWidth={1.4} /></span>
            <p>أكثر من متجر — <strong>حكاية عيلة</strong> بتكبر معاكم جيل ورا جيل</p>
            <span className="story-strip__english">ESTABLISHED IN EGYPT <i>·</i> 1948</span>
          </div>
        </section>

        <section id="story" className="heritage-section section-pad">
          <div className="heritage-section__copy">
            <span className="eyebrow">من مغاغة إلى كل بيت</span>
            <h2>اسم يشهد له التاريخ <em>منذ ١٩٤٨.</em></h2>
            <p className="heritage-section__lead">تأسست مجموعة وادي النيل التجارية عام ١٩٤٨ في مدينة مغاغة بمحافظة المنيا، وبدأت في تجارة الجملة والقطاعي لأقمشة الرجال والسيدات.</p>
            <p>ومع مرور الزمان وتعاقب الأجيال، شهدت المجموعة تطوراً كبيراً حتى أصبحت من أكبر السناتر التجارية المتكاملة لكل ما يلزم البيت العصري. وما زال قسم الأقمشة موجوداً ويتم تطويره بشكل دوري.</p>
            <ul className="heritage-section__list" aria-label="تخصصات مجموعة وادي النيل">
              <li><span>01</span>الملابس</li>
              <li><span>02</span>الأحذية</li>
              <li><span>03</span>الأدوات المنزلية وتجهيز العرائس</li>
              <li><span>04</span>المفروشات والستائر</li>
              <li><span>05</span>السجاد</li>
              <li><span>06</span>الأقمشة</li>
            </ul>
          </div>
          <div className="heritage-section__facts" aria-label="حقائق عن المجموعة">
            <article className="heritage-fact"><strong>١٩٤٨</strong><span>سنة التأسيس</span></article>
            <article className="heritage-fact"><strong>٤</strong><span>فروع قريبة منكم</span></article>
            <article className="heritage-fact"><strong>٧٠+</strong><span>عاماً في الأسواق</span></article>
            <article className="heritage-fact"><strong>∞</strong><span>حكايات مع كل جيل</span></article>
          </div>
        </section>

        <section id="stores" className="section-pad stores-section">
          <div className="stores-section__intro">
            <SectionHeading eyebrow="قريبين منكم" title="اختاروا فرعكم" description="أربع وجهات، نفس الروح. زوروا صفحتكم المفضلة أو افتحوا الطريق على الخريطة." />
            <a className="text-link" href={stores[0].facebook} target="_blank" rel="noreferrer">تابعونا على فيسبوك <ArrowLeft size={15} /></a>
          </div>
          <div className="stores-grid">
            {stores.map((store) => <StoreCard key={store.englishName} store={store} />)}
          </div>
        </section>

        <section id="categories" className="categories-section section-pad">
          <div className="categories-section__topline">
            <SectionHeading eyebrow="في كل زيارة حكاية" title="كل اللي بتحبوه… في مكان واحد" description="تشكيلة متجددة للبس، للبيت، وللتفاصيل اللي بتكمل يومكم." />
            <div className="categories-section__aside"><span>DISCOVER</span><ArrowDownLeft size={26} strokeWidth={1.2} /></div>
          </div>
          <div className="categories-grid">
            {categories.map((category) => <CategoryCard key={category.title} category={category} />)}
          </div>
        </section>

        <section id="contact" className="contact-section section-pad">
          <div className="contact-section__pattern" aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="contact-section__content">
            <span className="eyebrow eyebrow--light">نحب نسمعكم</span>
            <h2>إحنا دايماً <em>معاكم</em></h2>
            <p>عندكم سؤال أو محتاجين تعرفوا أقرب فرع؟ اختاروا طريقة التواصل المناسبة، وفريقنا هيرد عليكم.</p>
            <div className="contact-section__actions">
              <a className="button button--cream" href={messengerUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} strokeWidth={1.6} /> راسلونا على ماسنجر <ExternalLink size={14} /></a>
              <a className="button button--whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} strokeWidth={1.6} /> واتساب <ExternalLink size={14} /></a>
              <a className="button button--outline-cream" href={phoneUrl}><Phone size={17} strokeWidth={1.6} /> اتصلوا بنا</a>
            </div>
            <a className="contact-section__number" href={phoneUrl}>{phoneNumber}</a>
          </div>
          <div className="contact-section__english"><span>WE'RE HERE TO HELP</span><strong>Say hello<br />anytime.</strong><ArrowUpLeft size={48} strokeWidth={0.7} /></div>
        </section>
      </main>

      <footer className="site-footer section-pad">
        <div className="site-footer__top">
          <div className="site-footer__brand"><Logo /><p>أسعار زمان لسه ليها مكان.</p><span>Since 1948</span></div>
          <div className="site-footer__links"><p className="footer-label">روابط سريعة</p><a href="#story">قصتنا</a><a href="#stores">فروعنا</a><a href="#categories">تشكيلتنا</a><a href="#contact">تواصل معنا</a></div>
          <div className="site-footer__links"><p className="footer-label">تابعونا</p>{stores.map((store) => <a key={store.facebook} href={store.facebook} target="_blank" rel="noreferrer">{store.englishName}</a>)}</div>
          <div className="site-footer__stamp"><span>EST.</span><strong>1948</strong><small>EGYPTIAN RETAIL</small></div>
        </div>
        <div className="site-footer__bottom"><span>© 2026 Wady El Neel Group. All rights reserved.</span><span>Made with lOVE by AR <Gem size={13} /></span></div>
      </footer>

      <a className="floating-messenger" href={messengerUrl} target="_blank" rel="noreferrer" aria-label="Message Wady El Neel Group on Messenger">
        <MessageCircle size={21} strokeWidth={1.7} /><span>ماسنجر</span>
      </a>
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="التواصل مع مجموعة وادي النيل عبر واتساب">
        <MessageCircle size={21} strokeWidth={1.7} /><span>واتساب</span>
      </a>
      <a className="back-to-top" href="#top" aria-label="Back to top"><ChevronDown size={17} /></a>
    </div>
  );
}

export default App;
