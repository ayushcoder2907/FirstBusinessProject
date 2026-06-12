import React from 'react';
import { useApp } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import storeInfo from '../data/storeInfo.json';
import { Sprout, ShieldCheck, HeartHandshake, Award } from 'lucide-react';

const About = () => {
  const { t, language } = useApp();

  const timelineEvents = [
    {
      year: "2023",
      title: { hi: "दुकान की स्थापना", en: "Establishment" },
      desc: { hi: "श्री पीयूष यादव जी द्वारा स्थानीय किसानों को उत्तम कृषि उत्पाद प्रदान करने के संकल्प के साथ दुकान की शुरुआत की गई।", en: "Started by Mr. Piyush Yadav to provide premium and certified agro inputs to local Chhibramau farmers." }
    },
    {
      year: "2024",
      title: { hi: "भरोसेमंद उत्पाद", en: "Trusted Inputs" },
      desc: { hi: "आरसीएफ (RCF), उत्तम (Uttam) खादों तथा बायर व सिंजेंटा जैसी भरोसेमंद कंपनियों के असली उत्पादों की बिक्री शुरू की।", en: "Started selling 100% genuine products from trusted brands like RCF, Uttam, Bayer, and Syngenta." }
    },
    {
      year: "2026",
      title: { hi: "डिजिटल किसान सेवा", en: "Digital Sourcing" },
      desc: { hi: "किसानों की सुविधा के लिए इस वेबसाइट/ऐप का शुभारंभ ताकि घर बैठे उत्पाद व जानकारी मिल सके।", en: "Launched this bilingual web application/PWA enabling easier product inquiries and info access." }
    }
  ];

  const valueCards = [
    {
      icon: <ShieldCheck size={32} />,
      title: { hi: "शुद्धता और ईमानदारी", en: "Purity & Integrity" },
      desc: { hi: "हम कभी भी मिलावटी या नकली सामान नहीं बेचते। हर सामान असली और भरोसेमंद होता है।", en: "We strictly condemn counterfeit goods. Every item is verified and authentic." }
    },
    {
      icon: <Sprout size={32} />,
      title: { hi: "किसान-प्रथम दृष्टिकोण", en: "Farmer-First" },
      desc: { hi: "हमारा उद्देश्य केवल मुनाफा कमाना नहीं, बल्कि किसान भाइयों की फसल को लहलहाना देखना है।", en: "Our focus is not just sales, but ensuring farmers achieve better yields." }
    },
    {
      icon: <HeartHandshake size={32} />,
      title: { hi: "अटूट विश्वास व गुणवत्ता", en: "Unshakable Trust & Quality" },
      desc: { hi: "किसान का भरोसा हमारी असली पूंजी है। हमारा सिद्धांत स्पष्ट है - 'दाम से समझौता होगा, काम (गुणवत्ता) से नहीं'!", en: "Farmer's trust is our core asset. Our motto is: 'We can compromise on price, but never on quality and performance'!" }
    }
  ];

  return (
    <div className="about-page">
      <Breadcrumbs />

      {/* Hero Section */}
      <section className="about-hero-section section-padding">
        <div className="container">
          <div className="grid-2 about-hero-grid">
            <div className="about-hero-content animate-slide-up">
              <span className="subtitle">{language === 'hi' ? 'हमारा इतिहास व कहानी' : 'Our Story'}</span>
              <h2>{language === 'hi' ? 'किसानों के प्रति समर्पित विश्वास' : 'Dedicated Trust in Agriculture'}</h2>
              
              <p className="about-story-p">
                {language === 'hi' 
                  ? "मधु खाद भंडार, छिबरामऊ (कन्नौज, उत्तर प्रदेश) में स्थित एक प्रमुख कृषि इनपुट स्टोर है। स्थापना के समय से ही हमारा एक ही उद्देश्य रहा है - किसानों को सर्वोत्तम और 100% असली खाद, बीज और कीटनाशक उपलब्ध कराना। हम किसी कंपनी के एकल या अधिकृत डीलर नहीं हैं, बल्कि हम सभी अच्छी और भरोसेमंद कंपनियों (जैसे उत्तम, आरसीएफ, श्रीराम, बायर और सिंजेंटा) के 100% असली उत्पाद बेचते हैं ताकि हमारे किसानों को हमेशा सही गुणवत्ता मिले।"
                  : "Madhu Khad Bhandar, located in Chhibramau (Kannauj, Uttar Pradesh), is a leading agricultural supply store. Since our establishment, our goal has been simple - providing farmers with 100% genuine and high-grade fertilizers, seeds, and crop protection products. Although we are not an official/exclusive dealer of any company yet, we sell genuine and trustworthy products of all reputed brands including Uttam, RCF, Shriram, Bayer, and Syngenta."}
              </p>
              
              <p className="about-story-p">
                {language === 'hi'
                  ? "हम केवल एक दुकान नहीं हैं, बल्कि किसानों के सच्चे सलाहकार हैं। हमारी दुकान पर किसान भाई आकर अपनी फसलों की समस्याओं पर चर्चा करते हैं और हमारे कृषि विशेषज्ञों की देखरेख में सही दवा और खुराक की जानकारी पाते हैं।"
                  : "We are not just a store, but a trusted advisor to our farmers. Farmer brothers visit us to discuss crop problems and get recommendations for correct crop protection chemicals and optimal dosages under expert guidance."}
              </p>

              <div className="about-quick-badges flex-align gap-3 flex-wrap">
                <div className="about-badge flex-align gap-2">
                  <Award size={18} />
                  <span>{language === 'hi' ? '100% असली उत्पाद' : '100% Genuine Products'}</span>
                </div>
                <div className="about-badge flex-align gap-2">
                  <Sprout size={18} />
                  <span>{language === 'hi' ? 'जैविक खेती को बढ़ावा' : 'Organic Farming Support'}</span>
                </div>
              </div>
            </div>
            
            <div className="about-hero-img-wrapper flex-center animate-fade">
              <div className="about-image-card">
                <img 
                  src="/shop_front.jpg" 
                  alt="Madhu Khad Bhandar Storefront"
                  className="about-main-img"
                />
                <div className="about-img-accent-border"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Owner Message Note with Real Image */}
      <section className="owner-message-section section-padding">
        <div className="container">
          <div className="owner-message-card card">
            <div className="owner-message-grid">
              <div className="owner-photo-col flex-center">
                <img 
                  src="/owner.png" 
                  alt={t(storeInfo.ownerName)} 
                  className="owner-avatar-large"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="owner-text-col">
                <span className="owner-title-tag">{language === 'hi' ? 'संचालक का संदेश' : 'Owner\'s Message'}</span>
                <h3>{t(storeInfo.ownerName)}</h3>
                <p className="owner-designation">{language === 'hi' ? 'संचालक, मधु खाद भंडार (छिबरामऊ)' : 'Proprietor, Madhu Khad Bhandar'}</p>
                <div className="owner-divider"></div>
                <p className="owner-quote">
                  "{t(storeInfo.ownerMessage)}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Statement */}
      <section className="values-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'हमारे सिद्धांत' : 'Our Principles'}</span>
            <h2>{language === 'hi' ? 'मूल्य जो हमारा मार्गदर्शन करते हैं' : 'Core Values That Guide Us'}</h2>
            <p>{language === 'hi' ? 'इन तीन स्तंभों पर टिकी है हमारे दुकान की प्रतिष्ठा।' : 'Our store\'s reputation stands strong on these three core pillars.'}</p>
          </div>

          <div className="grid-3 values-grid">
            {valueCards.map((card, index) => (
              <div key={index} className="value-card card text-center">
                <div className="value-icon-wrapper flex-center">
                  {card.icon}
                </div>
                <h3 className="value-card-title">{t(card.title)}</h3>
                <p className="value-card-desc">{t(card.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Milestones */}
      <section className="timeline-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'विकास यात्रा' : 'Our Milestones'}</span>
            <h2>{language === 'hi' ? 'मधु खाद भंडार की विकास यात्रा' : 'Our Journey Over the Years'}</h2>
            <p>{language === 'hi' ? 'एक छोटा कदम जो आज हज़ारों किसानों के भरोसे की नींव बना।' : 'A small step that has built the foundation of trust for thousands of farmers.'}</p>
          </div>

          <div className="timeline-wrapper">
            <div className="timeline-line"></div>
            {timelineEvents.map((event, index) => (
              <div 
                key={index} 
                className={`timeline-item flex-between ${index % 2 === 0 ? 'left-align' : 'right-align'}`}
              >
                <div className="timeline-dot-center"></div>
                <div className="timeline-content-box card">
                  <span className="timeline-year">{event.year}</span>
                  <h3 className="timeline-item-title">{t(event.title)}</h3>
                  <p className="timeline-item-desc">{t(event.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .about-story-p {
          font-size: 1.05rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 20px;
          text-align: left;
        }
        .about-quick-badges {
          margin-top: 24px;
        }
        .about-badge {
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 700;
        }
        .about-image-card {
          position: relative;
          width: 85%;
          height: 380px;
        }
        .about-main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-soft);
          z-index: 5;
          position: relative;
        }
        .about-img-accent-border {
          position: absolute;
          top: 20px;
          left: 20px;
          right: -20px;
          bottom: -20px;
          border: 4px solid var(--primary-medium);
          border-radius: var(--radius-md);
          z-index: 1;
        }
        @media (max-width: 768px) {
          .about-hero-grid {
            grid-template-columns: 1fr;
          }
          .about-image-card {
            width: 100%;
            height: 300px;
            margin-top: 30px;
          }
        }

        /* Owner message section */
        .owner-message-section {
          background-color: var(--bg-darker);
        }
        .owner-message-card {
          padding: 40px;
          border-left: 6px solid var(--primary);
        }
        .owner-message-grid {
          display: grid;
          grid-template-columns: 1fr 4fr;
          gap: 32px;
        }
        @media (max-width: 768px) {
          .owner-message-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .owner-message-card {
            padding: 30px 20px;
          }
        }
        .owner-avatar-large {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background-color: var(--primary-light);
          border: 4px solid var(--border-color);
        }
        .owner-title-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary);
          text-transform: uppercase;
          background-color: var(--primary-light);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          width: fit-content;
          display: inline-block;
          margin-bottom: 8px;
        }
        .owner-text-col h3 {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 4px;
        }
        .owner-designation {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }
        .owner-divider {
          height: 2px;
          background-color: var(--border-color);
          margin: 12px 0 20px 0;
          width: 100px;
        }
        @media (max-width: 768px) {
          .owner-divider {
            margin-left: auto;
            margin-right: auto;
          }
          .owner-title-tag {
            margin: 0 auto 12px auto;
          }
        }
        .owner-quote {
          font-size: 1.1rem;
          line-height: 1.7;
          color: var(--text-secondary);
          font-style: italic;
          font-weight: 500;
        }

        /* Core Values card styles */
        .value-icon-wrapper {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background-color: var(--primary-light);
          color: var(--primary);
          margin: 0 auto 20px auto;
        }
        .value-card-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .value-card-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        /* Timeline styles */
        .timeline-wrapper {
          position: relative;
          max-width: 900px;
          margin: 40px auto 0 auto;
          padding: 20px 0;
        }
        .timeline-line {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 4px;
          background-color: var(--border-color);
          transform: translateX(-50%);
        }
        .timeline-item {
          position: relative;
          width: 100%;
          margin-bottom: 40px;
          display: flex;
        }
        .timeline-dot-center {
          position: absolute;
          top: 30px;
          left: 50%;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background-color: var(--card-bg);
          border: 4px solid var(--primary-medium);
          transform: translateX(-50%);
          z-index: 10;
        }
        .timeline-content-box {
          width: 45%;
          padding: 24px;
          position: relative;
        }
        .timeline-year {
          display: inline-block;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 8px;
        }
        .timeline-item-title {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .timeline-item-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
        .left-align {
          justify-content: flex-start;
        }
        .right-align {
          justify-content: flex-end;
        }
        @media (max-width: 768px) {
          .timeline-line {
            left: 20px;
          }
          .timeline-item {
            justify-content: flex-start;
            padding-left: 45px;
          }
          .timeline-dot-center {
            left: 20px;
          }
          .timeline-content-box {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
