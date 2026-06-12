import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import initialTestimonials from '../data/testimonials.json';
import { Star, Quote, PenTool, CheckCircle } from 'lucide-react';

const TestimonialsPage = () => {
  const { t, language, addToast } = useApp();
  const [testimonials, setTestimonials] = useState(() => {
    const saved = localStorage.getItem('user_testimonials');
    const parsed = saved ? JSON.parse(saved) : [];
    return [...initialTestimonials, ...parsed];
  });

  // Form States
  const [name, setName] = useState('');
  const [crop, setCrop] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !text || !crop) {
      addToast(
        language === 'hi' 
          ? 'कृपया फॉर्म के सभी डिब्बे भरें।' 
          : 'Please fill in all form fields.',
        'warning'
      );
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newReview = {
        id: `user-${Date.now()}`,
        name: { hi: name, en: name },
        crop: { hi: crop, en: crop },
        rating: rating,
        text: { hi: text, en: text },
        date: new Date().toISOString().split('T')[0]
      };

      const updated = [newReview, ...testimonials.filter(item => !item.id.toString().includes('user'))];
      const userAdded = [newReview, ...testimonials.filter(item => item.id.toString().includes('user'))];
      
      // Update local storage
      localStorage.setItem('user_testimonials', JSON.stringify(userAdded));
      setTestimonials([newReview, ...testimonials]);

      addToast(
        language === 'hi'
          ? 'धन्यवाद! आपकी समीक्षा समीक्षा के बाद लाइव कर दी जाएगी।'
          : 'Thank you! Your testimonial has been submitted successfully.',
        'success'
      );

      // Reset Form
      setName('');
      setCrop('');
      setRating(5);
      setText('');
      setIsSubmitting(false);
    }, 800);
  };

  const renderStars = (ratingCount) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star 
        key={i} 
        size={16} 
        className={i < ratingCount ? 'star-filled-pg' : 'star-empty-pg'} 
      />
    ));
  };

  return (
    <div className="testimonials-page">
      <Breadcrumbs />

      {/* Header */}
      <section className="testimonials-list-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">{language === 'hi' ? 'संतुष्ट किसान भाई' : 'Farmer Feedback'}</span>
            <h2>{language === 'hi' ? 'किसानों की जुबानी, हमारे खाद-बीज की कहानी' : 'Farmer Success Stories'}</h2>
            <p>
              {language === 'hi' 
                ? 'हमारे उर्वरक, कीटनाशक और हाइब्रिड बीजों का उपयोग कर क्षेत्र के किसानों ने पाया बम्पर उत्पादन।' 
                : 'Farmers across the region share their experience of high-yield harvests after using our inputs.'}
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid-2 testimonials-page-grid">
            {testimonials.map((item) => (
              <div key={item.id} className="testimonial-card-page card animate-slide-up">
                <Quote size={40} className="card-quote-icon" />
                <div className="testimonial-header flex-between">
                  <div className="stars-wrapper flex-align">
                    {renderStars(item.rating)}
                  </div>
                  <span className="testimonial-date">{item.date}</span>
                </div>
                
                <p className="testimonial-page-text">"{t(item.text)}"</p>
                
                <div className="testimonial-page-footer flex-align gap-3">
                  <div className="avatar-placeholder-pg flex-center" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👨‍🌾</div>
                  <div>
                    <h4 className="farmer-name-pg">{t(item.name)}</h4>
                    <span className="farmer-crop-pg">
                      {language === 'hi' ? 'फसल: ' : 'Crop: '}{t(item.crop)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review Submission Form */}
      <section className="submit-testimonial-section section-padding">
        <div className="container">
          <div className="review-form-wrapper card">
            <div className="form-header text-center">
              <PenTool size={32} className="form-icon-header" />
              <h2>{language === 'hi' ? 'अपना अनुभव साझा करें' : 'Write a Testimonial'}</h2>
              <p>{language === 'hi' ? 'क्या आपने भी हमारी दुकान से सामान खरीदा है? अपना अनुभव अन्य किसान भाइयों के साथ साझा करें।' : 'Did you buy products from us? Share your feedback to assist other farmers.'}</p>
            </div>

            <form onSubmit={handleSubmit} className="testimonial-input-form">
              <div className="grid-2 form-inputs-grid">
                <div className="form-group-field">
                  <label>{language === 'hi' ? 'आपका नाम *' : 'Your Name *'}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={language === 'hi' ? 'जैसे: राम सिंह नागर' : 'e.g. Ram Singh Nagar'}
                  />
                </div>

                <div className="form-group-field">
                  <label>{language === 'hi' ? 'मुख्य उगाई गई फसल *' : 'Primary Crop Grown *'}</label>
                  <input
                    type="text"
                    required
                    value={crop}
                    onChange={(e) => setCrop(e.target.value)}
                    placeholder={language === 'hi' ? 'जैसे: धान / गेहूं / आलू' : 'e.g. Paddy / Wheat / Potato'}
                  />
                </div>

                <div className="form-group-field">
                  <label>{language === 'hi' ? 'स्टार रेटिंग (1 से 5) *' : 'Rating (1 to 5) *'}</label>
                  <div className="rating-select-wrapper">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={`rating-btn ${num <= rating ? 'active' : ''}`}
                        onClick={() => setRating(num)}
                      >
                        <Star size={20} className={num <= rating ? 'fill-star' : ''} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-group-field full-width-field">
                <label>{language === 'hi' ? 'आपकी समीक्षा (अनुभव) *' : 'Your Feedback *'}</label>
                <textarea
                  required
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={language === 'hi' ? 'हमारे बीज या खाद के बारे में अपनी राय विस्तार से लिखें...' : 'Write your experience with our seed or fertilizer products...'}
                ></textarea>
              </div>

              <div className="form-submit-box text-center">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span>{language === 'hi' ? 'भेजा जा रहा है...' : 'Submitting...'}</span>
                  ) : (
                    <>
                      <CheckCircle size={18} />
                      <span>{language === 'hi' ? 'समीक्षा सबमिट करें' : 'Submit Review'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        .testimonials-page-grid {
          margin-bottom: 50px;
        }
        .testimonial-card-page {
          padding: 24px;
          position: relative;
        }
        .card-quote-icon {
          position: absolute;
          top: 15px;
          right: 15px;
          color: var(--primary-light);
          opacity: 0.4;
        }
        .stars-wrapper {
          gap: 2px;
        }
        .star-filled-pg {
          fill: var(--secondary);
          color: var(--secondary);
        }
        .star-empty-pg {
          color: var(--border-color);
        }
        .testimonial-date {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .testimonial-page-text {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin: 16px 0;
          font-style: italic;
        }
        .avatar-placeholder-pg {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: var(--primary-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          border: 1px solid var(--border-color);
        }
        .farmer-name-pg {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 2px;
        }
        .farmer-loc-pg {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .farmer-crop-pg {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--primary);
          background-color: var(--primary-light);
          padding: 1px 8px;
          border-radius: 4px;
          display: inline-block;
          margin-top: 4px;
        }

        /* Form styling */
        .submit-testimonial-section {
          background-color: var(--bg-darker);
        }
        .review-form-wrapper {
          max-width: 800px;
          margin: 0 auto;
          padding: 40px;
        }
        @media (max-width: 640px) {
          .review-form-wrapper {
            padding: 24px;
          }
        }
        .form-icon-header {
          color: var(--primary);
          margin-bottom: 12px;
        }
        .form-header h2 {
          font-size: 1.75rem;
          font-weight: 800;
          margin-bottom: 8px;
        }
        .form-header p {
          color: var(--text-secondary);
          margin-bottom: 30px;
        }
        .testimonial-input-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
          text-align: left;
        }
        .form-group-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .form-group-field label {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-secondary);
        }
        .form-group-field input, .form-group-field textarea {
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background-color: var(--bg-color);
          color: var(--text-primary);
          font-size: 0.95rem;
          outline: none;
          transition: border-color var(--transition-fast);
        }
        .form-group-field input:focus, .form-group-field textarea:focus {
          border-color: var(--primary);
        }
        .rating-select-wrapper {
          display: flex;
          gap: 6px;
          padding: 8px 0;
        }
        .rating-btn {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        .rating-btn.active, .rating-btn:hover {
          color: var(--secondary);
        }
        .fill-star {
          fill: var(--secondary);
        }
        .form-submit-box {
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
};

export default TestimonialsPage;
