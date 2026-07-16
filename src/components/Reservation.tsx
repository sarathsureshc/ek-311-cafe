import React, { useState } from 'react';

interface ReservationProps {
  onSuccess: (message: string) => void;
}

export const Reservation: React.FC<ReservationProps> = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  // Minimum date should be today
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date || !time) {
      alert('Please fill out all required fields.');
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const referenceId = `EK-${Math.floor(1000 + Math.random() * 9000)}`;
      const reservationData = {
        id: referenceId,
        name,
        phone,
        guests,
        date,
        time,
        notes,
        createdAt: new Date().toISOString()
      };

      // Save to localStorage to mock database
      const existing = localStorage.getItem('ek311_reservations');
      const list = existing ? JSON.parse(existing) : [];
      list.push(reservationData);
      localStorage.setItem('ek311_reservations', JSON.stringify(list));

      setLoading(false);
      onSuccess(`Table Reserved! Your confirmation code is ${referenceId}.`);
      
      // Reset form
      setName('');
      setPhone('');
      setGuests('2');
      setDate('');
      setTime('');
      setNotes('');
    }, 1200);
  };

  return (
    <section id="reservation" className="section" style={{ borderTop: '1px solid rgba(245, 239, 230, 0.05)' }}>
      <div className="section-header reveal">
        <span className="section-subtitle">Reservations</span>
        <h2 className="section-title">Book A Cozy Spot</h2>
        <div className="section-divider"></div>
      </div>

      <div className="reserve-card reveal">
        <form onSubmit={handleSubmit} className="reserve-form">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Ahmad Mansoor" 
              required 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input 
              type="tel" 
              className="form-input" 
              placeholder="e.g. +971 50 123 4567" 
              required 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Number of Guests</label>
            <select 
              className="form-input" 
              value={guests} 
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Person</option>
              <option value="2">2 People</option>
              <option value="3">3 People</option>
              <option value="4">4 People</option>
              <option value="5">5 People</option>
              <option value="6">6+ People (Group)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Date *</label>
            <input 
              type="date" 
              className="form-input" 
              min={today}
              required 
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Preferred Time *</label>
            <select 
              className="form-input" 
              required 
              value={time} 
              onChange={(e) => setTime(e.target.value)}
            >
              <option value="">Select Time</option>
              <option value="07:00">07:00 AM</option>
              <option value="08:00">08:00 AM</option>
              <option value="09:00">09:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="13:00">01:00 PM</option>
              <option value="14:00">02:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="16:00">04:00 PM</option>
              <option value="17:00">05:00 PM</option>
              <option value="18:00">06:00 PM</option>
              <option value="19:00">07:00 PM</option>
              <option value="20:00">08:00 PM</option>
              <option value="21:00">09:00 PM</option>
              <option value="22:00">10:00 PM</option>
              <option value="23:00">11:00 PM</option>
            </select>
          </div>

          <div className="form-group form-group-full">
            <label className="form-label">Special Requests / Notes</label>
            <textarea 
              className="form-input" 
              rows={4} 
              placeholder="Let us know if you need high chairs, or have dietary preferences..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>

          <div className="reserve-btn-wrapper">
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={loading}
              style={{ minWidth: '220px' }}
            >
              {loading ? 'Confirming...' : 'Request Reservation'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
