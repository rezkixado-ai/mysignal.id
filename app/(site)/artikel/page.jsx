import Link from 'next/link';
import { getArticleList, getArticleCategories, fmtDate } from '../../../lib/xdata.js';
import Media from '../../../components/site/Media.jsx';
import FiberArt from '../../../components/site/FiberArt.jsx';
import Parallax from '../../../components/site/Parallax.jsx';
import Reveal from '../../../components/site/Reveal.jsx';
import Tilt from '../../../components/site/Tilt.jsx';
import SIcon from '../../../components/site/SIcon.jsx';
import '../../../styles/xignal-artikel.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Artikel — Wawasan & Eksplorasi Teknologi',
  description: 'Informasi, panduan dan insight seputar fiber optik, jaringan, cybersecurity dan teknologi masa depan.',
  alternates: { canonical: '/artikel' }
};

const PER = 9;
const href = (kategori, q, hal) => {
  const p = new URLSearchParams();
  if (kategori) p.set('kategori', kategori);
  if (q) p.set('q', q);
  if (hal && hal > 1) p.set('hal', String(hal));
  const qs = p.toString();
  return `/artikel${qs ? `?${qs}` : ''}`;
};
const linkOf = (a) => (a.slug ? `/article/${a.slug}` : '/artikel');

export default async function ArtikelPage({ searchParams }) {
  const kategori = typeof searchParams?.kategori === 'string' ? searchParams.kategori : '';
  const q = typeof searchParams?.q === 'string' ? searchParams.q.slice(0, 80) : '';
  const hal = Math.max(1, parseInt(searchParams?.hal, 10) || 1);
  const isFront = !kategori && !q;
  const [cats, list] = await Promise.all([
    getArticleCategories(),
    getArticleList({ limit: PER + (hal === 1 && isFront ? 1 : 0), offset: (hal - 1) * PER + (hal > 1 && isFront ? 1 : 0), category: kategori, q })
  ]);
  const featured = hal === 1 && isFront && list.items.length ? list.items[0] : null;
  const rest = featured ? list.items.slice(1) : list.items;
  const pages = Math.max(1, Math.ceil(list.total / PER));
  const heading = q ? `Hasil untuk “${q}”` : kategori || 'Artikel Terbaru';

  return (
    <div className="m-art">
      <Parallax />

      <header className={`a-hero${featured ? '' : ' a-hero-short'}`}>
        <div className="a-hero-bg" aria-hidden="true">
          <div className="a-layer art-0" data-par="-0.35">
            {featured?.cover_media_url
              ? <Media src={featured.cover_media_url} video={featured.cover_media_type === 'video'} alt="" />
              : <FiberArt />}
          </div>
        </div>
        <div className="a-ghost" aria-hidden="true"><span data-par="0.45">ARTIKEL</span></div>
        <div className="x-wrap a-hero-in">
          <div data-par="0.12">
            <p className="m-kicker">{featured ? `Artikel utama • ${featured.category || 'Teknologi'}` : 'Wawasan & eksplorasi'}</p>
            <h1>{featured ? featured.title : heading}</h1>
            {featured ? (
              <>
                {featured.excerpt ? <p className="a-hero-desc">{featured.excerpt}</p> : null}
                <div className="a-hero-meta">
                  <Link href={linkOf(featured)} className="a-btn">Baca artikel <SIcon name="arrow" size={16} /></Link>
                  <span>{fmtDate(featured.published_at)}{featured.read_minutes ? ` • ${featured.read_minutes} menit baca` : ''}</span>
                </div>
              </>
            ) : <p className="a-hero-desc">Panduan dan insight seputar jaringan, fiber optik, dan keamanan.</p>}
          </div>
        </div>
      </header>

      <div className="a-bar" id="daftar">
        <div className="x-wrap a-bar-in">
          <nav className="a-cats" aria-label="Kategori artikel">
            {['', ...cats].map((c) => (
              <Link key={c || 'semua'} href={href(c, q, 1)} scroll={false} className={kategori === c ? 'on' : ''} aria-current={kategori === c ? 'true' : undefined}>{c || 'Semua'}</Link>
            ))}
          </nav>
          <form className="a-find" action="/artikel" method="get" role="search">
            {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
            <input key={q} type="search" name="q" defaultValue={q} placeholder="Cari artikel…" aria-label="Cari artikel" />
            <button type="submit" aria-label="Cari"><SIcon name="search" size={16} /></button>
          </form>
        </div>
      </div>

      <section className="a-sec">
        <div className="x-wrap">
          <div className="a-title">
            <h2>{heading}</h2>
            <span>{list.total} tulisan</span>
          </div>

          {rest.length ? (
            <div className="a-grid">
              {rest.map((a, i) => (
                <Reveal key={a.id} className={`a-cell a-cell-${i % 6}`} delay={(i % 3) * 100}>
                  <Tilt className="a-tilt">
                    <Link href={linkOf(a)} className="a-card">
                      <span className="a-card-media">
                        <span className={`a-card-img art-${i % 3}`} data-par="-0.09">
                          <Media src={a.cover_media_url} video={a.cover_media_type === 'video'} alt={a.title} icon="fiber" />
                        </span>
                      </span>
                      <span className="a-num" aria-hidden="true">{String((hal - 1) * PER + i + 1).padStart(2, '0')}</span>
                      <span className="a-card-body">
                        <small>{a.category}<i>{fmtDate(a.published_at)}</i></small>
                        <h3>{a.title}</h3>
                        {a.excerpt ? <span className="a-excerpt">{a.excerpt}</span> : null}
                        <em>Baca <SIcon name="arrow" size={14} /></em>
                      </span>
                    </Link>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          ) : (!featured && <p className="x-empty">Belum ada artikel yang cocok.</p>)}

          {pages > 1 && (
            <nav className="a-pager" aria-label="Halaman">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                n === hal ? <span key={n} aria-current="page">{n}</span> : <Link key={n} href={href(kategori, q, n)}>{n}</Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      {cats.length > 0 && (
        <section className="a-topics" aria-label="Jelajahi topik">
          <div className="a-stripe" aria-hidden="true">
            <div data-par="0.3">JARINGAN • FIBER OPTIK • FTTH</div>
          </div>
          <div className="x-wrap">
            <h2>Jelajahi Topik</h2>
            <ul>
              {cats.slice(0, 6).map((c, i) => (
                <li key={c}>
                  <Reveal delay={i * 60}>
                    <Link href={`${href(c, '', 1)}#daftar`}><b>{String(i + 1).padStart(2, '0')}</b><span>{c}</span><SIcon name="arrowUpRight" size={22} /></Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
