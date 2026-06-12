import React from 'react';
import { useApp } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import storeInfo from '../data/storeInfo.json';
import { Sprout, ShieldAlert, Sparkles, HeartHandshake } from 'lucide-react';

const Services = () => {
  const { t, navigateTo, language } = useApp();

  const services = [
    {
      icon: <Sprout size={36} />,
      title: { hi: "बीज चयन और बुवाई सलाह", en: "Seed Consultation" },
      desc: { 
        hi: "मौसम और मिट्टी की स्थिति के अनुसार उत्तम बीजों (जैसे श्रीराम सुपर 303 गेहूं) के चुनाव में मार्गदर्शन।", 
        en: "Guidance in choosing the best crop varieties (like Shriram Super 303 Wheat) based on seasonal changes and soil conditions." 
      },
      details: {
        hi: "हम किसानों को फसल बुवाई से पहले सही बीज दर, बुवाई के समय और नर्सरी प्रबंधन की पूरी जानकारी प्रदान करते हैं। प्रमाणित बीजों की उत्पादकता क्षमता को बढ़ाने के लिए विशेष टिप्स साझा किए जाते हैं ताकि दाने घने और बालियां लंबी हों।",
        en: "We assist farmers in calculating seed rates, sowing times, and nursery bed preparations. Special guidelines are shared to maximize the output of certified seeds for better tillering."
      }
    },
    {
      icon: <Sparkles size={36} />,
      title: { hi: "उर्वरक एवं पोषण प्रबंधन", en: "Nutrient Management" },
      desc: { 
        hi: "मिट्टी की उपजाऊ शक्ति बढ़ाने के लिए यूरिया, उत्तम डीएपी और पोटाश के संतुलित उपयोग की सलाह।", 
        en: "Scientific advisory on balanced applications of Urea, Uttam DAP, and Potash to restore soil health." 
      },
      details: {
        hi: "हर खेत की मिट्टी अलग होती है। हम मिट्टी की उर्वरता रिपोर्ट के आधार पर खाद की सही मात्रा और जिंक, सल्फर, प्लांट ग्रोथ रेगुलेटर जैसे सूक्ष्म पोषक तत्वों के उचित छिड़काव समय का कार्यक्रम तैयार करके देते हैं।",
        en: "Every soil behaves differently. Based on your soil profile, we suggest fertilizer dosages and schedules for applying micronutrients like Zinc, Sulphur, and growth boosters."
      }
    },
    {
      icon: <ShieldAlert size={36} />,
      title: { hi: "सटीक फसल सुरक्षा (कीट-रोग निदान)", en: "Crop Protection Advice" },
      desc: { 
        hi: "फसलों में लगने वाले कीट, फफूंद या खरपतवार की पहचान कर उनके विनाश के लिए सही दवा और सही खुराक का परामर्श।", 
        en: "Identification of pests, fungal outbreaks, and weeds, suggesting appropriate chemical remedies and safe dosages." 
      },
      details: {
        hi: "फसल में रोग लगने पर प्रभावित पत्ती का फोटो व्हाट्सएप नंबर 7007424970 पर भेजें। हमारे कृषि विशेषज्ञ तुरंत बीमारी की पहचान कर सबसे असरदार और असली रासायनिक दवाओं (जैसे साफ, बायर कॉन्फिडोर) के छिड़काव की सलाह देंगे।",
        en: "WhatsApp a leaf photo to 7007424970 when crops get diseased. Our advisors identify the disease instantly and recommend genuine crop protection sprays (e.g., Saaf, Bayer Confidor)."
      }
    }
  ];

  const steps = [
    {
      num: "1",
      title: { hi: "समस्या बताएं", en: "Describe Issue" },
      desc: { hi: "फसल की समस्या या जरूरत की फोटो खींचें या विवरण व्हाट्सएप पर भेजें।", en: "Take a picture of the affected crop or list your fertilizer needs over WhatsApp." }
    },
    {
      num: "2",
      title: { hi: "विशेषज्ञ सलाह पाएं", en: "Get Expert Advice" },
      desc: { hi: "हमारे कृषि विशेषज्ञ से मिलकर या व्हाट्सएप पर समाधान प्राप्त करें।", en: "Consult our advisor at the shop or get answers over WhatsApp." }
    },
    {
      num: "3",
      title: { hi: "स्टोर से पिक-अप करें", en: "Pick-up from Store" },
      desc: { hi: "राजकीय दरों पर 100% असली उत्पाद दुकान से प्राप्त करें।", en: "Collect 100% genuine inputs at government approved rates from our shop." }
    }
  ];

  return (
    <div className="services-page">
      <Breadcrumbs />

      {/* Hero Header */}
      <section className="services-hero-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'दुकानदार की सहायता' : 'Support Center'}</span>
            <h2>{language === 'hi' ? 'किसानों के लिए हमारी कृषि सेवाएं' : 'Our Agricultural Services'}</h2>
            <p>
              {language === 'hi' 
                ? 'हम केवल खाद-बीज बेचते नहीं हैं, बल्कि फसलों की बुवाई से लेकर कटाई तक हर कदम पर विश्वसनीय सलाह भी देते हैं।' 
                : 'We do not just sell inputs; we support farmers with scientific advice from sowing to harvest.'}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid-2 services-grid">
            {services.map((ser, index) => (
              <div key={index} className="service-detail-card card animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="service-icon-header flex-align gap-3">
                  <div className="service-icon-circle flex-center">
                    {ser.icon}
                  </div>
                  <h3 className="service-title-text">{t(ser.title)}</h3>
                </div>
                <p className="service-short-desc">{t(ser.desc)}</p>
                <div className="service-divider-line"></div>
                <div className="service-long-details">
                  <h5>{language === 'hi' ? 'विस्तृत सेवा लाभ:' : 'Service Scope:'}</h5>
                  <p>{t(ser.details)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Workflow Steps */}
      <section className="workflow-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'सलाह लेने की प्रक्रिया' : 'How It Works'}</span>
            <h2>{language === 'hi' ? 'फसल सलाह प्राप्त करने के 3 आसान कदम' : '3 Easy Steps to Get Crop Advisory'}</h2>
            <p>{language === 'hi' ? 'किसान भाई नीचे दी गई विधि से आसानी से सलाह पा सकते हैं।' : 'Follow these simple steps to connect with our agricultural advisors.'}</p>
          </div>

          <div className="grid-3 workflow-grid">
            {steps.map((step, index) => (
              <div key={index} className="workflow-step-card card text-center">
                <div className="step-number-badge flex-center">{step.num}</div>
                <h3 className="step-title-text">{t(step.title)}</h3>
                <p className="step-desc-text">{t(step.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Support */}
      <section className="services-cta-section section-padding">
        <div className="container">
          <div className="services-cta-card card flex-between flex-wrap">
            <div className="services-cta-text flex-align gap-4">
              <div className="support-avatar flex-center">💬</div>
              <div className="text-left">
                <h3>{language === 'hi' ? 'तत्काल कृषि सलाह चाहिए?' : 'Need Urgent Agricultural Advice?'}</h3>
                <p>{language === 'hi' ? 'व्हाट्सएप पर प्रभावित पौधे की फोटो भेजें और सलाह पाएं।' : 'Send a photo of the affected plant on WhatsApp for expert advice.'}</p>
              </div>
            </div>
            
            <div className="services-cta-buttons flex-align gap-3 flex-wrap">
              <a 
                href={`https://wa.me/917007424970?text=${encodeURIComponent(language === 'hi' ? 'नमस्ते पीयूष भैया, मुझे फसल सलाह चाहिए।' : 'Hello, I need crop advice.')}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
              >
                <HeartHandshake size={16} />
                {language === 'hi' ? 'व्हाट्सएप चैट' : 'WhatsApp Chat'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .services-grid {
          margin-bottom: 50px;
        }
        .service-detail-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          text-align: left;
        }
        .service-icon-circle {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background-color: var(--primary-light);
          color: var(--primary);
          flex-shrink: 0;
        }
        .service-title-text {
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0;
        }
        .service-short-desc {
          margin-top: 14px;
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .service-divider-line {
          height: 1px;
          background-color: var(--border-color);
          margin: 20px 0;
        }
        .service-long-details h5 {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary);
          text-transform: uppercase;
          margin-bottom: 6px;
        }
        .service-long-details p {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* Workflow styles */
        .workflow-step-card {
          padding: 30px 24px;
          position: relative;
        }
        .step-number-badge {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: var(--primary);
          color: #ffffff;
          font-size: 1.25rem;
          font-weight: 800;
          margin: 0 auto 20px auto;
        }
        .step-title-text {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .step-desc-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        /* Services CTA */
        .services-cta-card {
          padding: 40px;
          background-color: var(--primary-light);
          border: 2px solid var(--primary-medium);
        }
        .support-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background-color: var(--primary);
          font-size: 1.75rem;
        }
        .text-left {
          text-align: left;
        }
        .text-left h3 {
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--primary-dark);
          margin-bottom: 4px;
        }
        .text-left p {
          color: var(--text-secondary);
        }
        @media (max-width: 1024px) {
          .services-cta-card {
            flex-direction: column;
            gap: 24px;
            text-align: center;
          }
          .services-cta-text {
            flex-direction: column;
            text-align: center;
          }
          .text-left {
            text-align: center;
          }
          .services-cta-buttons {
            justify-content: center;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Services;
