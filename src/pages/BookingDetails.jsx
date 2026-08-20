import React, { useState } from 'react';
import BookingSummary from '../components/BookingSummary';
import Timeline from '../components/Timeline';
import styles from '../styles/BookingDetails.module.css';

const mockBookingData = {
  flight: {
    departure: 'New York (JFK)',
    arrival: 'Tokyo (NRT)',
    departureTime: '08:00 AM',
    arrivalTime: '11:00 PM',
    date: '2023-12-15',
    duration: '14h 0m',
    airline: 'Japan Airlines',
    flightNumber: 'JL 123',
    seat: '12A',
    class: 'Business',
    baggage: '2 pieces (7 kg each)'
  },
  passenger: {
    name: 'Jane Doe',
    title: 'Ms.',
    idType: 'Passport',
    idNumber: 'AB123456'
  },
  contact: {
    email: 'jane.doe@example.com',
    phone: '+1 (555) 000-0000'
  },
  payment: {
    method: 'Credit Card',
    cardNumber: '**** **** **** 1234',
    expiry: '12/25',
    cvv: '***'
  },
  price: {
    base: 1200,
    taxes: 200,
    fees: 50,
    total: 1450
  },
  status: 'Confirmed'
};

export default function BookingDetails() {
  const [activeSection, setActiveSection] = useState('contact');

  const toggleSection = (section) => {
    setActiveSection(activeSection === section ? null : section);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Complete Your Booking</h1>
        <p className={styles.subtitle}>Almost there. Please review your details and finalize your journey.</p>
      </div>

      <div className={styles.content}>
        <div className={styles.leftColumn}>
          <div className={styles.notice}>
            <span className="material-symbols-outlined">info</span>
            <div>
              <h4>Important Notice</h4>
              <p>Please ensure all names match your government-issued ID exactly. Changes after booking may incur additional fees.</p>
            </div>
          </div>

          <section className={styles.section}>
            <div className={styles.sectionHeader} onClick={() => toggleSection('contact')}>
              <div className={styles.sectionTitle}>
                <span className="material-symbols-outlined">contacts</span>
                <h2>Contact Details</h2>
              </div>
            </div>
            {activeSection === 'contact' && (
              <div className={styles.sectionContent}>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label>First Name</label>
                    <input type="text" placeholder="e.g. Jane" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Last Name</label>
                    <input type="text" placeholder="e.g. Doe" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Email Address</label>
                    <input type="email" placeholder="jane.doe@example.com" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Phone Number</label>
                    <div className={styles.phoneInput}>
                      <select>
                        <option>+1 (US)</option>
                        <option>+44 (UK)</option>
                      </select>
                      <input type="tel" placeholder="(555) 000-0000" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader} onClick={() => toggleSection('passenger')}>
              <div className={styles.sectionTitle}>
                <span className="material-symbols-outlined">person</span>
                <h2>Passenger Details</h2>
              </div>
              <span className={styles.passengerBadge}>Adult 1</span>
            </div>
            {activeSection === 'passenger' && (
              <div className={styles.sectionContent}>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label>Title</label>
                    <select>
                      <option>Mr.</option>
                      <option>Ms.</option>
                      <option>Mrs.</option>
                      <option>Dr.</option>
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label>First Name</label>
                    <input type="text" placeholder="As on ID" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Last Name</label>
                    <input type="text" placeholder="As on ID" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>ID Type</label>
                    <select>
                      <option>Passport</option>
                      <option>National ID</option>
                      <option>Driver's License</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader} onClick={() => toggleSection('payment')}>
              <div className={styles.sectionTitle}>
                <span className="material-symbols-outlined">credit_card</span>
                <h2>Payment Details</h2>
              </div>
            </div>
            {activeSection === 'payment' && (
              <div className={styles.sectionContent}>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label>Payment Method</label>
                    <select>
                      <option>Credit Card</option>
                      <option>Debit Card</option>
                      <option>PayPal</option>
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Card Number</label>
                    <input type="text" placeholder="**** **** **** 1234" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM/YY" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>CVV</label>
                    <input type="text" placeholder="***" />
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        <div className={styles.rightColumn}>
          <BookingSummary bookingData={mockBookingData} />
          <Timeline />
        </div>
      </div>
    </div>
  );
}
