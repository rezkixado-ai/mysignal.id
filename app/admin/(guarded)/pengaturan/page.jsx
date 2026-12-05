'use client';

import { useEffect, useState } from 'react';
import { xGetSettings, xSaveSettings } from '../../../../lib/xapi.js';
import { uploadMedia } from '../../../../lib/api.js';
import Icon from '../../../../components/Icon.jsx';
import { HEADLINE_FONTS, BODY_FONTS, previewHref } from '../../../../lib/xfonts.js';

const T = 'text', A = 'textarea';
const GROUPS = [
  { id: 'tampilan', title: 'Tampilan & Font', fields: [
    ['font_heading', 'Font headline (judul)', 'font-head', 'Dipakai untuk semua judul di seluruh website.'],
    ['font_body', 'Font body (isi teks)', 'font-body', 'Dipakai untuk paragraf, artikel, tombol, dan form di seluruh website.']
  ] },
  { id: 'penulis', title: 'Penulis Artikel', fields: [
    ['article_author_name', 'Nama penulis', T, 'Tampil di halaman detail artikel.'],
    ['article_author_role', 'Jabatan / keterangan', T],
    ['article_author_photo', 'Foto penulis', 'image', 'Opsional. Kosongkan untuk memakai ikon gradasi.']
  ] },
  { id: 'background', title: 'Background Beranda', fields: [
    ['bg_artikel', 'Background Artikel Pilihan', 'media', 'Gambar atau video. Kosong = tampilan bawaan.'],
    ['bg_news', 'Background News', 'media', 'Gambar atau video. Kosong = tampilan bawaan.'],
    ['bg_reels', 'Background Reels', 'media', 'Gambar atau video. Kosong = tampilan bawaan.']
  ] },
  { id: 'kontak', title: 'Sosial Media & Footer', fields: [
    ['footer_tagline', 'Tagline footer', A],
    ['social_instagram', 'Link Instagram', T], ['social_youtube', 'Link YouTube', T], ['social_linkedin', 'Link LinkedIn', T]
  ] },
  { id: 'tentang', title: 'Halaman Tentang', fields: [
    ['about_hero_title', 'Judul utama', T], ['about_hero_desc', 'Deskripsi', A], ['about_cta_title', 'Judul CTA bawah', T], ['about_cta_body', 'Isi CTA bawah', A]
  ] }
];

export default function Pengaturan() {
  const [vals, setVals] = useState(null);
  const [openId, setOpenId] = useState('tampilan');
  const [orig, setOrig] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);
  const notify = (message, type = 'ok') => { setToast({ message, type }); setTimeout(() => setToast(null), 3000); };

  useEffect(() => { xGetSettings().then((v) => { setVals(v); setOrig({ h: v.font_heading, b: v.font_body }); }).catch((e) => notify(e.message, 'error')); }, []);
  const set = (k, v) => setVals((s) => ({ ...s, [k]: v }));

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await xSaveSettings(vals);
      notify('Pengaturan tersimpan');
      if (orig && (orig.h !== vals.font_heading || orig.b !== vals.font_body)) setTimeout(() => window.location.reload(), 700);
    } catch (err) { notify(err.message, 'error'); } finally { setSaving(false); }
  }
  async function upload(file, key) {
    if (!file) return;
    setUploading(true);
    try { const r = await uploadMedia(file); set(key, r.url); } catch (err) { notify(err.message, 'error'); } finally { setUploading(false); }
  }

  return (
    <form onSubmit={save}>
      <div className="adm-head">
        <div>
          <h1 className="adm-h1 hl">Pengaturan</h1>
          <p className="adm-sub">Teks dan sosial media yang tampil di website</p>
        </div>
      </div>
      {!vals && <p className="adm-sub">Memuat…</p>}
      {vals && GROUPS.map((g) => (
        <section className="card xa-acc" key={g.id}>
          <button type="button" className="xa-acc-h" aria-expanded={openId === g.id} onClick={() => setOpenId(openId === g.id ? '' : g.id)}>
            <span>{g.title}</span><span className={`xa-acc-c${openId === g.id ? ' on' : ''}`}><Icon name="chevron" size={18} /></span>
          </button>
          {openId === g.id && (
            <div className="xa-fgrid xa-acc-b">
              {g.fields.map(([key, label, type, hint]) => {
                if (type === 'font-head' || type === 'font-body') {
                  const list = type === 'font-head' ? HEADLINE_FONTS : BODY_FONTS;
                  const cur = vals[key] || (type === 'font-head' ? 'red-hat' : 'inter');
                  return (
                    <div className="field" key={key}>
                      <label>{label}</label>
                      <link rel="stylesheet" href={previewHref()} />
                      <div className="xa-fonts">
                        {Object.entries(list).map(([id, f]) => (
                          <button type="button" key={id} className={`xa-font${cur === id ? ' on' : ''}`} onClick={() => set(key, id)} aria-pressed={cur === id}>
                            <span className="xa-font-sample" style={{ fontFamily: `${f.family}, sans-serif`, fontWeight: type === 'font-head' ? 800 : 500 }}>
                              {type === 'font-head' ? 'Fiber Optik' : 'Data dikirim lewat cahaya'}
                            </span>
                            <b>{f.label}</b>
                            <small>{f.note}</small>
                          </button>
                        ))}
                      </div>
                      {hint && <p className="xa-hint">{hint}</p>}
                    </div>
                  );
                }
                if (type === 'media') {
                  const v = vals[key] || '';
                  return (
                    <div className="field" key={key}>
                      <label htmlFor={`s-${key}`}>{label}</label>
                      <input id={`s-${key}`} type="text" value={v} onChange={(e) => set(key, e.target.value)} placeholder="/bg/nama-file.jpg atau https://…" />
                      <input type="file" accept="image/*,video/mp4,video/webm" disabled={uploading} style={{ marginTop: 8 }} onChange={(e) => { upload(e.target.files?.[0], key); e.target.value = ''; }} />
                      {v && <button type="button" className="btn btn-ghost" style={{ marginTop: 8 }} onClick={() => set(key, '')}>Hapus background</button>}
                      <p className="xa-hint">{uploading ? 'Uploading…' : hint}</p>
                    </div>
                  );
                }
                if (type === 'image') {
                  const v = vals[key] || '';
                  return (
                    <div className="field" key={key}>
                      <label>{label}</label>
                      <label className={`xa-imgbox${v ? ' has' : ''}`}>
                        {v ? <img src={v} alt="" /> : <span className="empty"><Icon name="upload" size={24} />{uploading ? 'Uploading…' : 'Ketuk untuk upload'}</span>}
                        <input type="file" accept="image/*" hidden onChange={(e) => { upload(e.target.files?.[0], key); e.target.value = ''; }} />
                      </label>
                      {v && <button type="button" className="btn btn-ghost" style={{ marginTop: 8 }} onClick={() => set(key, '')}>Hapus gambar</button>}
                      {hint && <p className="xa-hint">{hint}</p>}
                    </div>
                  );
                }
                return (
                  <div className="field" key={key}>
                    <label htmlFor={`s-${key}`}>{label}</label>
                    {type === 'textarea'
                      ? <textarea id={`s-${key}`} rows={3} value={vals[key] ?? ''} onChange={(e) => set(key, e.target.value)} />
                      : <input id={`s-${key}`} type="text" value={vals[key] ?? ''} onChange={(e) => set(key, e.target.value)} />}
                    {hint && <p className="xa-hint">{hint}</p>}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ))}
      {vals && (
        <div className="xa-save"><button className="btn" type="submit" disabled={saving || uploading}>{saving ? 'Menyimpan…' : 'Simpan pengaturan'}</button></div>
      )}
      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </form>
  );
}
