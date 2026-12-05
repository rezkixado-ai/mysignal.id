import Link from 'next/link';
import { getArticleList } from '../../../lib/xdata.js';
import { ArticleCard } from '../../../components/site/Cards.jsx';
import Reveal from '../../../components/site/Reveal.jsx';
import SIcon from '../../../components/site/SIcon.jsx';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'News — Kabar Teknologi Jaringan',
  description: 'Kabar terbaru seputar jaringan, fiber optik, internet, dan cybersecurity.',
  alternates: { canonical: '/news' }
};

export default async function NewsPage() {
  const list = await getArticleList({ limit: 60, type: 'news' });
  const items = list.demo ? list.items.filter((a) => a.article_type === 'news') : list.items;
  return (
    <>
      <header className="x-phead">
        <div className="x-wrap">
          <nav className="x-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><SIcon name="chevronR" size={12} /><span>News</span></nav>
          <h1>Kabar <span className="x-grad-text">Terbaru</span></h1>
          <p>Kabar terbaru seputar jaringan, fiber optik, internet, dan cybersecurity.</p>
        </div>
      </header>
      <section className="x-sec">
        <div className="x-wrap">
          {items.length ? (
            <div className="x-agrid x-agrid-3">{items.map((a, i) => <Reveal key={a.id} delay={(i % 3) * 90}><ArticleCard a={a} full /></Reveal>)}</div>
          ) : <p className="x-empty">Belum ada news.</p>}
        </div>
      </section>
    </>
  );
}
