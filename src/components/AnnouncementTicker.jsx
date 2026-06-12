import React from 'react';
import { useApp } from '../context/AppContext';
import announcements from '../data/announcements.json';

const AnnouncementTicker = () => {
  const { t } = useApp();
  const activeAnnouncements = announcements.filter(ann => ann.active);

  if (activeAnnouncements.length === 0) return null;

  // Duplicate list to make scrolling infinite and seamless
  const displayItems = [...activeAnnouncements, ...activeAnnouncements, ...activeAnnouncements];

  return (
    <div className="announcement-bar no-print">
      <div className="announcement-ticker">
        {displayItems.map((item, index) => (
          <span key={`${item.id}-${index}`} className="ticker-item">
            {t(item.text)}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementTicker;
