import React, { useState, useEffect } from 'react';
import { menuItems } from '../data/menuData';

type CategoryType = 'coffee' | 'matcha-tea' | 'mocktails' | 'breakfast' | 'croissants-pastries' | 'desserts';

interface CategoryTab {
  id: CategoryType;
  label: string;
}

const CATEGORIES: CategoryTab[] = [
  { id: 'coffee', label: 'Specialty Coffee' },
  { id: 'matcha-tea', label: 'Matcha & Tea' },
  { id: 'mocktails', label: 'Craft Mocktails' },
  { id: 'breakfast', label: 'Cozy Breakfast' },
  { id: 'croissants-pastries', label: 'Croissants & Pastries' },
  { id: 'desserts', label: 'Signature Desserts' }
];

export const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CategoryType>('coffee');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [filteredItems, setFilteredItems] = useState(menuItems.filter(item => item.category === 'coffee'));

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => {
      setFilteredItems(menuItems.filter(item => item.category === activeTab));
      setIsTransitioning(false);
    }, 250); // Matches opacity transition speed
    
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <section id="menu" className="section">
      <div className="section-header reveal">
        <span className="section-subtitle">Gourmet Selection</span>
        <h2 className="section-title">Filterable Menu</h2>
        <div className="section-divider"></div>
      </div>

      {/* Tabs list */}
      <div className="menu-tabs reveal">
        {CATEGORIES.map(category => (
          <button
            key={category.id}
            className={`menu-tab-btn ${activeTab === category.id ? 'active' : ''}`}
            onClick={() => setActiveTab(category.id)}
            aria-selected={activeTab === category.id}
            role="tab"
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Menu grid */}
      <div 
        className="menu-grid" 
        style={{ 
          opacity: isTransitioning ? 0 : 1,
          transform: isTransitioning ? 'translateY(10px)' : 'translateY(0)',
          transition: 'opacity 0.25s ease, transform 0.25s ease'
        }}
      >
        {filteredItems.map(item => (
          <div key={item.id} className="menu-item-row">
            <div className="menu-item-img-wrapper">
              <img 
                src={item.image} 
                alt={`${item.name} at EK 311° Cafe`} 
                className="menu-item-img"
                loading="lazy"
              />
            </div>
            <div className="menu-item-details">
              <div className="menu-item-head">
                <h3 className="menu-item-title">{item.name}</h3>
                <span className="menu-item-price">AED {item.price}</span>
              </div>
              <p className="menu-item-description">{item.description}</p>
              <div className="menu-item-tags">
                {item.tags && item.tags.map((tag, i) => (
                  <span key={i} className="menu-item-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
