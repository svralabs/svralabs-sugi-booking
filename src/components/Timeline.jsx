import React from 'react';
import styles from '../styles/BookingDetails.module.css';

const timelineSteps = [
  { id: 1, title: 'Booking Created', status: 'completed', time: '10:30 AM' },
  { id: 2, title: 'Payment Processed', status: 'completed', time: '10:32 AM' },
  { id: 3, title: 'Confirmation Sent', status: 'completed', time: '10:35 AM' },
  { id: 4, title: 'Boarding Pass Issued', status: 'upcoming', time: '12:00 PM' },
  { id: 5, title: 'Flight Departure', status: 'upcoming', time: '2:00 PM' }
];

export default function Timeline() {
  return (
    <div className={styles.timelineCard}>
      <h3>Booking Timeline</h3>
      <div className={styles.timeline}>
        {timelineSteps.map((step, index) => (
          <div key={step.id} className={styles.timelineStep}>
            <div className={styles.timelineMarker}>
              {step.status === 'completed' ? (
                <span className="material-symbols-outlined">check_circle</span>
              ) : (
                <span className={styles.upcomingMarker}>{index + 1}</span>
              )}
            </div>
            <div className={styles.timelineContent}>
              <h4>{step.title}</h4>
              <p>{step.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
