'use client';
import ResourceManager from '../../../../components/admin/ResourceManager.jsx';

const CATS = ['Kabel FO', 'OLT/ONU', 'Tools', 'Aksesoris', 'Switch & Router', 'Lainnya'];
const config = {
  resource: 'products', title: 'Rekomendasi Affiliate', singular: 'Rekomendasi', primary: 'name', thumb: 'image_url', publishKey: 'is_published', sortKey: 'sort_order',
  meta: (r) => [r.category, r.affiliate_url ? 'Ada link' : 'Belum ada link'],
  fields: [
    { key: 'image_url', label: 'Foto', type: 'image' },
    { key: 'name', label: 'Nama perangkat', type: 'text', required: true, placeholder: 'Optical Power Meter' },
    { key: 'category', label: 'Kategori', type: 'select', options: CATS },
    { key: 'affiliate_url', label: 'Link affiliate', type: 'url', required: true, placeholder: 'https://…', hint: 'Hanya item dengan link yang tampil di situs' },
    { key: 'description', label: 'Kenapa direkomendasikan', type: 'textarea' },
    { key: 'sort_order', label: 'Urutan', type: 'number' },
    { key: 'is_published', label: 'Published', type: 'toggle' }
  ]
};
export default function Page() { return <ResourceManager config={config} />; }
