import React from 'react';
import { FaStar, FaGoogle } from 'react-icons/fa';

interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  source: string;
}

const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Ahmad Mansoor',
    avatar: 'AM',
    rating: 5,
    text: 'Top-notch specialty coffee in Dubai! The V60 was extremely clean and full of floral notes. The staff makes you feel right at home.',
    source: 'Google Review'
  },
  {
    id: 'r2',
    name: 'Sarah Khalaf',
    avatar: 'SK',
    rating: 5,
    text: 'EK 311° Cafe is my absolute favorite work spot. Open late until 12 AM, very cozy lighting, and the strawberry matcha latte is unmatched!',
    source: 'Google Review'
  },
  {
    id: 'r3',
    name: 'Chloe Dubois',
    avatar: 'CD',
    rating: 5,
    text: 'Amazing açai bowl! Perfectly thick, cold, and loaded with fresh fruit toppings. Beautiful moody design and calming vibe.',
    source: 'Google Review'
  },
  {
    id: 'r4',
    name: 'Hamad Alblooshi',
    avatar: 'HA',
    rating: 5,
    text: 'The croissant chicken bahorat is a must-try. Flaky, hot, savory, and incredibly well-seasoned. Super friendly baristas.',
    source: 'Google Review'
  },
  {
    id: 'r5',
    name: 'Jessica Loren',
    avatar: 'JL',
    rating: 5,
    text: 'Great specialty spot inside Remal Mall. Elegant dark aesthetic, cozy study corners, excellent music selection, and premium matcha.',
    source: 'Google Review'
  },
  {
    id: 'r6',
    name: 'Ryan Tan',
    avatar: 'RT',
    rating: 5,
    text: 'The Cloud Espresso is a game changer. The cold sweet cream floating on top of the warm espresso layer is pure genius. 10/10.',
    source: 'Google Review'
  }
];

export const Reviews: React.FC = () => {
  // We duplicate the list to make the loop seamless
  const duplicatedReviews = [...REVIEWS, ...REVIEWS];

  return (
    <section id="reviews" className="reviews-section">
      <div className="section-header reveal">
        <span className="section-subtitle">Google Reviews</span>
        <h2 className="section-title">Cozy Experiences</h2>
        <div className="section-divider"></div>
      </div>

      <div className="reviews-marquee-container reveal">
        <div className="reviews-marquee-track">
          {duplicatedReviews.map((review, index) => (
            <div key={`${review.id}-${index}`} className="review-card">
              <div className="review-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-author">
                <div className="review-author-avatar">{review.avatar}</div>
                <div>
                  <h4 className="review-author-name">{review.name}</h4>
                  <span className="review-author-source">
                    <FaGoogle style={{ fontSize: '0.75rem', marginRight: '4px', verticalAlign: 'middle' }} />
                    {review.source}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
