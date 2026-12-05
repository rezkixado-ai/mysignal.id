import AutoVideo from './AutoVideo.jsx';

// Background custom per section (gambar atau video), diatur dari Admin → Pengaturan.
const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src.split('#')[0]);

export default function SectionBg({ src }) {
  const url = String(src || '').trim();
  if (!url) return null;
  return (
    <div className="m-secbg" aria-hidden="true">
      {isVideo(url) ? <AutoVideo src={url} /> : <img src={url} alt="" loading="lazy" />}
    </div>
  );
}
