import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import demo from '../../data/demo.json';
export default function DemoNotice() {
  const { t } = useLanguage();
  return <aside className="demo-notice" aria-label="Site notice">
    <strong>{t(demo.banner)}</strong><p>{t(demo.intakeNotice)}</p>
    <nav aria-label="Notice links"><Link to="/experience">{t(demo.noticeLinks.journey)}</Link><Link to="/trust">{t(demo.noticeLinks.trust)}</Link></nav>
  </aside>;
}
