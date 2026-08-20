import React from 'react';
import styles from '../styles/BookingDetails.module.css';

export default function BookingSummary({ bookingData }) {
  return (
    <div className={styles.summaryCard}>
      <div className={styles.summaryHeader}>
        <h3>Booking Summary</h3>
        <span className={`${styles.statusBadge} ${styles[bookingData.status.toLowerCase()]}`}>
          {bookingData.status}
        </span>
      </div>

      <div className={styles.flightInfo}>
        <div className={styles.route}>
          <span className={styles.airport}>{bookingData.flight.departure}</span>
          <span className={styles.arrow}>→</span>
          <span className={styles.airport}>{bookingData.flight.arrival}</span>
        </div>
        <div className={styles.timeInfo}>
          <span>{bookingData.flight.departureTime}</span>
          <span className={styles.duration}>{bookingData.flight.duration}</span>
          <span>{bookingData.flight.arrivalTime}</span>
        </div>
        <div className={styles.date}>{bookingData.flight.date}</div>
      </div>

      <div className={styles.flightDetails}>
        <div className={styles.detailItem}>
          <span className="material-symbols-outlined">airline_seat_recline_extra</span>
          <span>{bookingData.flight.seat}</span>
        </div>
        <div className={styles.detailItem}>
          <span className="material-symbols-outlined">work</span>
          <span>{bookingData.flight.class}</span>
        </div>
        <div className={styles.detailItem}>
          <span className="material-symbols-outlined">luggage</span>
          <span>{bookingData.flight.baggage}</span>
        </div>
      </div>

      <div className={styles.priceBreakdown}>
        <div className={styles.priceItem}>
          <span>Base Fare</span>
          <span>${bookingData.price.base.toFixed(2)}</span>
        </div>
        <div className={styles.priceItem}>
          <span>Taxes & Fees</span>
          <span>${bookingData.price.taxes.toFixed(2)}</span>
        </div>
        <div className={styles.priceItem}>
          <span>Service Fees</span>
          <span>${bookingData.price.fees.toFixed(2)}</span>
        </div>
        <div className={`${styles.priceItem} ${styles.total}`}>
          <span>Total</span>
          <span>${bookingData.price.total.toFixed(2)}</span>
        </div>
      </div>

      <button className={styles.confirmButton}>Confirm Booking</button>
    </div>
  );
}
