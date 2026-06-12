import React from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare } from 'lucide-react';
import storeInfo from '../data/storeInfo.json';

const FloatingContact = () => {
  const { language } = useApp();

  const whatsappMessage = language === 'hi' 
    ? 'नमस्ते प्रो. पीयूष यादव, मुझे कृषि उत्पादों और खाद-बीज के बारे में जानकारी चाहिए।' 
    : 'Hello Mr. Piyush Yadav, I would like to inquire about agricultural inputs and seeds.';

  const encodedMsg = encodeURIComponent(whatsappMessage);
  const whatsappUrl = `https://wa.me/${storeInfo.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodedMsg}`;

  return (
    <div className="floating-actions no-print">
      {/* WhatsApp Button */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="floating-btn whatsapp animate-float"
        data-tooltip={language === 'hi' ? 'व्हाट्सएप चैट करें' : 'WhatsApp Us'}
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare size={24} />
      </a>
    </div>
  );
};

export default FloatingContact;
