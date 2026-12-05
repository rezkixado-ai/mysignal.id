import Link from 'next/link';
import { getRecommendations } from '../../../lib/xdata.js';
import Media from '../../../components/site/Media.jsx';
import Reveal from '../../../components/site/Reveal.jsx';
import SIcon from '../../../components/site/SIcon.jsx';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Rekomendasi Perangkat',
  description: 'Rekomendasi perangkat dan alat jaringan pilihan redaksi Xignal.',
  alternates: { canonical: '/rekomendasi' }
};

export default async function RekomendasiPage() {
  const items = await getRecommendations();
  return (
    <>
      <header className="x-phead">
        <div className="x-wrap">
          <nav className="x-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><SIcon name="chevronR" size={12} /><span>Rekomendasi</span></nav>
          <h1>Rekomendasi <span className="x-grad-text">Perangkat</span></h1>
          <p>Perangkat dan alat jaringan pilihan redaksi.</p>
        </div>
      </header>
      <section className="x-sec">
        <div className="x-wrap">
          <p className="m-disclosure">Halaman ini berisi link affiliate. Kami bisa mendapat komisi kalau kamu membeli lewat link tersebut, tanpa biaya tambahan buatmu.</p>
          {items.length ? (
            <div className="m-reco">
              {items.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 80}>
                  <article className="x-card">
                    <div className="m-reco-img"><Media src={p.image_url} alt={p.name} icon="cube" /></div>
                    {p.category ? <span><span className="x-tag">{p.category}</span></span> : null}
                    <h2>{p.name}</h2>
                    {p.description ? <p>{p.description}</p> : null}
                    <a className="x-btn x-btn-line" href={p.affiliate_url} target="_blank" rel="sponsored nofollow noopener noreferrer">Cek di toko <SIcon name="arrowUpRight" size={14} /></a>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : <p className="x-empty">Belum ada rekomendasi.</p>}
        </div>
      </section>
    </>
  );
}
