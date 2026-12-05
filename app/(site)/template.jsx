// template.jsx dirender ulang tiap pindah halaman, jadi transisinya ikut diputar.
export default function Template({ children }) {
  return <div className="m-page-in">{children}</div>;
}
