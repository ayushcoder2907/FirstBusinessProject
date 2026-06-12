import React from 'react';
import { useApp } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import brandsData from '../data/brands.json';
import { ShieldCheck, Award, ThumbsUp } from 'lucide-react';

const Brands = () => {
  const { t, language } = useApp();

  // Map brand logos to beautiful styled fallback avatars using stylized letters and colors
  // to avoid broken images while looking extremely premium
  const getBrandIcon = (name) => {
    const maps = {
      "IFFCO": { char: "I", bg: "#e8f5e9", color: "#2e7d32" },
      "Bayer CropScience": { char: "B", bg: "#e3f2fd", color: "#1565c0" },
      "Syngenta": { char: "S", bg: "#fff3e0", color: "#ef6c00" },
      "Pioneer (Corteva)": { char: "P", bg: "#f3e5f5", color: "#6a1b9a" },
      "UPL (United Phosphorus)": { char: "U", bg: "#efebe9", color: "#4e342e" },
      "Shriram Seeds": { char: "S", bg: "#fce4ec", color: "#c2185b" }
    };
    return maps[name] || { char: name.charAt(0), bg: "var(--primary-light)", color: "var(--primary)" };
  };

  const guarantees = [
    {
      icon: <ShieldCheck size={28} />,
      title: { hi: "100% असली उत्पाद", en: "100% Genuine Products" },
      desc: { hi: "हम भरोसेमंद स्रोतों से सीधे कंपनियों के असली और गुणवत्तापूर्ण उत्पाद लाते हैं।", en: "We source genuine, high-quality products directly from trusted agricultural partners." }
    },
    {
      icon: <Award size={28} />,
      title: { hi: "कंपनी सील और वारंटी", en: "Company Sealed Bags" },
      desc: { hi: "सभी बीज और कीटनाशक कंपनी की मूल पैकिंग और सील के साथ बेचे जाते हैं। वजन और शुद्धता की पूरी गारंटी।", en: "All seeds and crop chemicals are sold in factory sealed original bags with full weight assurance." }
    },
    {
      icon: <ThumbsUp size={28} />,
      title: { hi: "आधिकारिक शिकायत निवारण", en: "Official Redressal" },
      desc: { hi: "यदि किसी उत्पाद में कोई गुणवत्ता संबंधी शिकायत आती है, तो हम कंपनी प्रतिनिधि से सीधे संपर्क करवाकर समाधान दिलाते हैं।", en: "Any quality complaints? We connect you directly with corporate agronomists for investigations." }
    }
  ];

  return (
    <div className="brands-page">
      <Breadcrumbs />

      {/* Header section */}
      <section className="brands-list-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'भरोसेमंद ब्रांड्स' : 'Trusted Brands'}</span>
            <h2>{language === 'hi' ? 'कृषि जगत के प्रतिष्ठित ब्रांड्स' : 'Reputed Agricultural Brands'}</h2>
            <p>
              {language === 'hi' 
                ? 'मधु खाद भंडार विश्वसनीय कंपनियों के असली उत्पाद बेचता है।' 
                : 'Madhu Khad Bhandar sells genuine products from trusted global and national agricultural brands.'}
            </p>
          </div>

          {/* Brands Grid */}
          <div className="grid-3 brands-grid">
            {brandsData.map((brand) => {
              const style = getBrandIcon(brand.name);
              return (
                <div key={brand.id} className="brand-card card text-center">
                  <div 
                    className="brand-logo-placeholder flex-center"
                    style={{ backgroundColor: style.bg, color: style.color }}
                  >
                    <span>{style.char}</span>
                  </div>
                  <h3 className="brand-card-title">{brand.name}</h3>
                  <p className="brand-card-desc">{t(brand.desc)}</p>
                  <span className="brand-certified-stamp">
                    ✓ {language === 'hi' ? '100% असली उत्पाद' : '100% Genuine'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Guarantee Section */}
      <section className="trust-guarantees-section section-padding">
        <div className="container">
          <div className="trust-guarantees-wrapper card">
            <div className="guarantees-header text-center">
              <span className="guarantee-badge">🛡️ {language === 'hi' ? 'असली की गारंटी' : 'Trust Seal'}</span>
              <h2>{language === 'hi' ? 'शुद्धता और प्रामाणिकता की गारंटी' : 'Our Authenticity Shield'}</h2>
              <p>{language === 'hi' ? 'मधु खाद भंडार से खरीदे गए हर उत्पाद पर किसानों को मिलता है पूरा भरोसा।' : 'Every purchase comes with our absolute assurance of genuine quality.'}</p>
            </div>

            <div className="grid-3 guarantees-grid">
              {guarantees.map((item, index) => (
                <div key={index} className="guarantee-card text-center">
                  <div className="guarantee-icon-circle flex-center">
                    {item.icon}
                  </div>
                  <h3 className="guarantee-title">{t(item.title)}</h3>
                  <p className="guarantee-desc">{t(item.desc)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .brands-grid {
          margin-bottom: 50px;
        }
        .brand-card {
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .brand-logo-placeholder {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          font-size: 2.25rem;
          font-weight: 800;
          box-shadow: var(--shadow-soft);
          border: 2px solid var(--border-color);
        }
        .brand-card-title {
          font-size: 1.35rem;
          font-weight: 700;
          margin-bottom: 0;
        }
        .brand-card-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.5;
          flex-grow: 1;
        }
        .brand-certified-stamp {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--success);
          background-color: var(--primary-light);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          border: 1px solid var(--primary-medium);
        }

        /* Guarantees */
        .trust-guarantees-section {
          background-color: var(--bg-darker);
        }
        .trust-guarantees-wrapper {
          padding: 50px 40px;
        }
        .guarantees-header {
          max-width: 650px;
          margin: 0 auto 40px auto;
        }
        .guarantee-badge {
          background-color: var(--primary-light);
          color: var(--primary);
          font-weight: 700;
          padding: 6px 16px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          display: inline-block;
          margin-bottom: 12px;
        }
        .guarantees-header h2 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 12px;
        }
        .guarantees-grid {
          margin-top: 20px;
        }
        .guarantee-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .guarantee-icon-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: var(--primary-light);
          color: var(--primary);
        }
        .guarantee-title {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 0;
        }
        .guarantee-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        @media (max-width: 768px) {
          .trust-guarantees-wrapper {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Brands;
