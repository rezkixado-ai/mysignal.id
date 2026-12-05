import '../../styles/xignal-site.css';
import '../../styles/xignal-media.css';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import ScrollProgress from '../../components/site/ScrollProgress.jsx';
import { getSettings } from '../../lib/xdata.js';

export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }) {
  const settings = await getSettings();
  return (
    <div className="xs">
      <ScrollProgress />
      <Navbar />
      <main className="x-main">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
