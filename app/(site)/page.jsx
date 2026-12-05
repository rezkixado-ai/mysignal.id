import Link from 'next/link';
import { getSettings, getHomeSlides, getVideos, getArticleList, fmtDate } from '../../lib/xdata.js';
import MediaHero from '../../components/site/MediaHero.jsx';
import Tilt from '../../components/site/Tilt.jsx';
import Reveal from '../../components/site/Reveal.jsx';
import HScroll from '../../components/site/HScroll.jsx';
import Media from '../../components/site/Media.jsx';
import SIcon from '../../components/site/SIcon.jsx';
import SectionBg from '../../components/site/SectionBg.jsx';
import { VideoCard } from '../../components/site/Cards.jsx';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Xignal — Media Teknologi Jaringan & FTTH',
  description: 'Artikel, news, dan reels seputar teknologi jaringan, fiber optik, dan FTTH.',
  alternates: { canonical: '/' }
};

const TOPICS = [
  { title: 'Fiber Optik & FTTH', desc: 'Dari kabel dropcore sampai arsitektur GPON.', kategori: 'Fiber Optik' },
  { title: 'Networking', desc: 'Routing, switching, dan cara internet bekerja.', kategori: 'Networking' },
  { title: 'Cybersecurity', desc: 'Ancaman terbaru dan cara menjaga jaringan.', kategori: 'Cybersecurity' }
];

const linkOf = (a) => (a.slug ? `/article/${a.slug}` : '/artikel');

export default async function Home() {
  const [s, slides, videos, list] = await Promise.all([getSettings(), getHomeSlides(), getVideos(10), getArticleList({ limit: 40 })]);
  const isNews = (a) => a.article_type === 'news';
  const news = list.items.filter(isNews).slice(0, 5);
  // Kalau belum ada artikel non-news, section Artikel memakai semua tulisan supaya tidak kosong.
  const nonNews = list.items.filter((a) => !isNews(a));
  const articles = (nonNews.length ? nonNews : list.items).slice(0, 4);
  const [lead, ...rest] = news;

  return (
    <>
      <MediaHero slides={slides} />

      <div className="x-wrap m-topics">
        {TOPICS.map((t, i) => (
          <Reveal key={t.title} delay={i * 110}>
            <Link href={`/artikel?kategori=${encodeURIComponent(t.kategori)}`} className="m-topic">
              <strong>{t.title}</strong>
              <span>{t.desc}</span>
              <em>Baca selengkapnya <SIcon name="arrow" size={15} /></em>
            </Link>
          </Reveal>
        ))}
      </div>

      <section className={`x-sec${s.bg_artikel ? ' m-has-bg' : ''}`}>
        <SectionBg src={s.bg_artikel} />
        <div className="x-wrap">
          <Reveal className="m-head">
            <p>Pahami lebih dalam</p>
            <h2>Artikel Pilihan</h2>
          </Reveal>
          {articles.length ? (
            <div className="m-cards">
              {articles.map((a, i) => (
                <Reveal key={a.id} delay={i * 90}>
                  <Tilt>
                    <Link href={linkOf(a)} className={`m-card art-${i % 3}`}>
                      <Media src={a.cover_media_url} video={a.cover_media_type === 'video'} alt={a.title} icon="fiber" />
                      <span className="m-card-body">
                        <small>{a.category}</small>
                        <h3>{a.title}</h3>
                        <span className="m-card-more">{a.excerpt}</span>
                      </span>
                    </Link>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          ) : <p className="x-empty">Belum ada artikel.</p>}
          <div className="m-center"><Link href="/artikel" className="m-link">Semua artikel <SIcon name="arrow" size={15} /></Link></div>
        </div>
      </section>

      {lead && (
        <section className={`x-sec${s.bg_news ? ' m-has-bg' : ''}`}>
          <SectionBg src={s.bg_news} />
          <div className="x-wrap">
            <Reveal className="m-head m-head-left">
              <p>Kabar terbaru</p>
              <h2>News</h2>
            </Reveal>
            <div className="m-news">
              <Reveal>
                <Link href={linkOf(lead)} className="m-lead">
                  <Media src={lead.cover_media_url} video={lead.cover_media_type === 'video'} alt={lead.title} icon="globe" />
                  <span className="m-lead-body">
                    <small>{lead.category} • {fmtDate(lead.published_at)}</small>
                    <h3>{lead.title}</h3>
                  </span>
                </Link>
              </Reveal>
              <ol className="m-rows">
                {rest.map((a, i) => (
                  <li key={a.id}>
                    <Reveal delay={i * 80}>
                      <Link href={linkOf(a)} className="m-row">
                        <b>{String(i + 2).padStart(2, '0')}</b>
                        <span><small>{a.category} • {fmtDate(a.published_at)}</small><strong>{a.title}</strong></span>
                        <SIcon name="arrowUpRight" size={18} />
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
            <div className="m-center"><Link href="/news" className="m-link">Semua news <SIcon name="arrow" size={15} /></Link></div>
          </div>
        </section>
      )}

      <section className={`m-reels${s.bg_reels ? ' m-has-bg' : ''}`} aria-labelledby="m-reels-title">
        <SectionBg src={s.bg_reels} />
        {!s.bg_reels && <div className="m-stars" aria-hidden="true" />}
        <div className="x-wrap">
          <Reveal>
            <h2 id="m-reels-title">Lihat Langsung<br />Dari Lapangan</h2>
            <p>Cuplikan reels seputar instalasi, perangkat, dan keseharian dunia jaringan.</p>
            <Link href="/video" className="m-watch"><span><SIcon name="play" size={14} /></span> Tonton semua reels</Link>
          </Reveal>
          <Reveal className="m-reels-row" delay={150}>
            <HScroll>{videos.map((v) => <VideoCard v={v} key={v.id} />)}</HScroll>
          </Reveal>
        </div>
      </section>
    </>
  );
}
