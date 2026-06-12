import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import storeInfo from '../data/storeInfo.json';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from 'lucide-react';

const Contact = () => {
  const { t, language, addToast } = useApp();

  // Form States
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // Validations
    if (!userName || !userPhone || !subject || !message) {
      addToast(
        language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें।' : 'Please fill in all required fields.',
        'warning'
      );
      return;
    }

    if (!/^\d{10}$/.test(userPhone.replace(/[^0-9]/g, ''))) {
      addToast(
        language === 'hi' ? 'कृपया एक वैध 10-अंकीय मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.',
        'warning'
      );
      return;
    }

    setIsSending(true);

    setTimeout(() => {
      const submission = {
        id: Date.now(),
        name: userName,
        phone: userPhone,
        subject,
        message,
        date: new Date().toLocaleString()
      };

      const savedSubmissions = localStorage.getItem('contact_submissions');
      const parsed = savedSubmissions ? JSON.parse(savedSubmissions) : [];
      localStorage.setItem('contact_submissions', JSON.stringify([submission, ...parsed]));

      // Format WhatsApp Message
      const introText = language === 'hi'
        ? 'नमस्ते पीयूष भैया, मैं आपकी वेबसाइट के माध्यम से संपर्क कर रहा हूँ।'
        : 'Hello Mr. Piyush Yadav, I am reaching out through your website.';
      
      const formattedMessage = `${introText}\n\n*${language === 'hi' ? 'नाम' : 'Name'}:* ${userName}\n*${language === 'hi' ? 'मोबाइल' : 'Mobile'}:* ${userPhone}\n*${language === 'hi' ? 'विषय' : 'Subject'}:* ${subject}\n*${language === 'hi' ? 'संदेश' : 'Message'}:* ${message}`;
      
      const whatsappMsgUrl = `https://wa.me/${storeInfo.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(formattedMessage)}`;

      // Open WhatsApp in a new tab
      window.open(whatsappMsgUrl, '_blank');

      addToast(
        language === 'hi' 
          ? 'व्हाट्सएप चैट खोली जा रही है! पीयूष भैया आपसे जल्द ही संपर्क करेंगे।' 
          : 'Opening WhatsApp Chat! We will contact you soon.',
        'success'
      );

      // Reset Form
      setUserName('');
      setUserPhone('');
      setSubject('');
      setMessage('');
      setIsSending(false);
    }, 800);
  };

  const whatsappMessage = language === 'hi' 
    ? 'नमस्ते प्रो. पीयूष यादव, मैं आपकी वेबसाइट के माध्यम से संपर्क कर रहा हूँ।' 
    : 'Hello Mr. Piyush Yadav, I am reaching out to you through your website.';

  const encodedMsg = encodeURIComponent(whatsappMessage);
  const whatsappUrl = `https://wa.me/${storeInfo.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodedMsg}`;

  return (
    <div className="contact-page">
      <Breadcrumbs />

      <section className="contact-info-form-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'दुकान से जुड़ें' : 'Get in Touch'}</span>
            <h2>{language === 'hi' ? 'मधु खाद भंडार से संपर्क करें' : 'Contact Our Agricultural Store'}</h2>
            <p>
              {language === 'hi' 
                ? 'बीज उपलब्धता, सरकारी खाद स्टॉक या किसी भी फसल रोग निदान के लिए निःसंकोच संपर्क करें।' 
                : 'Reach out to inquire about seed stocks, fertilizer arrival, or crop protection advice.'}
            </p>
          </div>

          <div className="contact-page-grid">
            {/* Column 1: Contact details */}
            <div className="contact-details-col animate-slide-up">
              <div className="contact-info-cards-stack">
                {/* Shop Address Card */}
                <div className="contact-detail-box card">
                  <div className="detail-box-icon flex-center">
                    <MapPin size={24} />
                  </div>
                  <div className="detail-box-text">
                    <h3>{language === 'hi' ? 'दुकान का पता' : 'Shop Address'}</h3>
                    <p>{t(storeInfo.contact.address)}</p>
                    <a href={storeInfo.contact.mapLink} target="_blank" rel="noopener noreferrer" className="detail-box-action-link">
                      {language === 'hi' ? 'गूगल मैप पर खोलें ➔' : 'Open in Google Maps ➔'}
                    </a>
                  </div>
                </div>

                {/* Call & WhatsApp Card */}
                <div className="contact-detail-box card">
                  <div className="detail-box-icon flex-center">
                    <Phone size={24} />
                  </div>
                  <div className="detail-box-text">
                    <h3>{language === 'hi' ? 'फोन और व्हाट्सएप संपर्क' : 'Phone & WhatsApp'}</h3>
                    <p><strong>{language === 'hi' ? 'कॉल: ' : 'Phone: '}</strong> {storeInfo.contact.phone}</p>
                    <p><strong>{language === 'hi' ? 'व्हाट्सएप: ' : 'WhatsApp: '}</strong> {storeInfo.contact.whatsapp}</p>
                    <div className="detail-box-double-actions flex-align gap-3" style={{ marginTop: '8px' }}>
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm btn-whatsapp-comp">
                        <MessageSquare size={14} />
                        <span>{language === 'hi' ? 'व्हाट्सएप चैट' : 'WhatsApp'}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Timings Card */}
                <div className="contact-detail-box card">
                  <div className="detail-box-icon flex-center">
                    <Clock size={24} />
                  </div>
                  <div className="detail-box-text">
                    <h3>{language === 'hi' ? 'खुलने का समय' : 'Business Hours'}</h3>
                    <p>{t(storeInfo.timings.weekdays)}</p>
                    <p>{t(storeInfo.timings.sunday)}</p>
                    <span className="timing-caution-badge">
                      * {language === 'hi' ? 'बुवाई सीजन में समय बढ़ाया जा सकता है' : 'Timings may extend during peak sowing seasons'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Form */}
            <div className="contact-form-col animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="contact-form-card card">
                <h3>{language === 'hi' ? 'पूछताछ या संदेश भेजें' : 'Send us a Message'}</h3>
                <p>{language === 'hi' ? 'नीचे दी गई जानकारी भरकर अपना सवाल भेजें। हम जल्द ही आपसे संपर्क करेंगे।' : 'Fill out the form below to send an inquiry. We will contact you soon.'}</p>
                
                <form onSubmit={handleFormSubmit} className="contact-form-layout">
                  <div className="form-input-group">
                    <label>{language === 'hi' ? 'आपका नाम *' : 'Your Name *'}</label>
                    <input
                      type="text"
                      required
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder={language === 'hi' ? 'जैसे: राजेश नागर' : 'e.g. Rajesh Nagar'}
                    />
                  </div>

                  <div className="form-input-group">
                    <label>{language === 'hi' ? 'मोबाइल नंबर (10 अंक) *' : 'Mobile Number (10 digits) *'}</label>
                    <input
                      type="tel"
                      required
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      placeholder={language === 'hi' ? 'जैसे: 7007424970' : 'e.g. 7007424970'}
                    />
                  </div>

                  <div className="form-input-group">
                    <label>{language === 'hi' ? 'विषय (Subject) *' : 'Subject *'}</label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={language === 'hi' ? 'जैसे: खाद का स्टॉक, बीज पूछताछ' : 'e.g. Fertilizer Stock, Seeds Purchase'}
                    />
                  </div>

                  <div className="form-input-group">
                    <label>{language === 'hi' ? 'आपका संदेश *' : 'Message *'}</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={language === 'hi' ? 'अपनी जरूरत या फसल की समस्या विस्तार से लिखें...' : 'Write your requirement or crop issues in detail...'}
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary full-width"
                    disabled={isSending}
                  >
                    {isSending ? (
                      <span>{language === 'hi' ? 'भेजा जा रहा है...' : 'Sending...'}</span>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>{language === 'hi' ? 'संदेश भेजें' : 'Send Message'}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-page-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          margin-bottom: 50px;
        }
        @media (max-width: 1024px) {
          .contact-page-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }
        
        /* Details list stacked */
        .contact-info-cards-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .contact-detail-box {
          display: flex;
          gap: 20px;
          padding: 24px;
          text-align: left;
        }
        .detail-box-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: var(--primary-light);
          color: var(--primary);
          flex-shrink: 0;
        }
        .detail-box-text h3 {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .detail-box-text p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .detail-box-action-link {
          display: inline-block;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--primary);
          margin-top: 8px;
        }
        .btn-whatsapp-comp {
          background-color: #25d366;
          border-color: #25d366;
          color: #ffffff !important;
        }
        .btn-whatsapp-comp:hover {
          background-color: #1ebe5d;
          box-shadow: 0 4px 10px rgba(37, 211, 102, 0.2);
        }
        .timing-caution-badge {
          display: block;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-style: italic;
          margin-top: 8px;
        }
        @media (max-width: 640px) {
          .contact-detail-box {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .detail-box-double-actions {
            justify-content: center;
          }
        }

        /* Form Card */
        .contact-form-card {
          padding: 32px;
          text-align: left;
          height: 100%;
        }
        .contact-form-card h3 {
          font-size: 1.35rem;
          font-weight: 800;
          margin-bottom: 8px;
        }
        .contact-form-card p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }
        .contact-form-layout {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-input-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .form-input-group label {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-secondary);
        }
        .form-input-group input, .form-input-group textarea {
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background-color: var(--bg-color);
          color: var(--text-primary);
          font-size: 0.95rem;
          outline: none;
          transition: border-color var(--transition-fast);
        }
        .form-input-group input:focus, .form-input-group textarea:focus {
          border-color: var(--primary);
        }

        /* Maps embed */
        .maps-section-embed {
          padding: 24px;
          text-align: left;
          margin-top: 40px;
        }
        .maps-header {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 16px;
        }
        .map-iframe-container {
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid var(--border-color);
        }
      `}</style>
    </div>
  );
};

export default Contact;
