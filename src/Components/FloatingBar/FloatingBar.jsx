import React, { useState } from 'react'
import './FloatingBar.css'
import { useScrollDirection } from '../../hooks/useScrollDirection'

import fbIcon from '../../assets/Lakeside/facebook.png'
import instaIcon from '../../assets/Lakeside/instagram.png'

const daysOfWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
const hoursByDay = {
  Mon: 'Closed',
  Tue: 'Closed',
  Wed: '11AM - 9PM',
  Thu: '11AM - 9PM',
  Fri: '11AM - 10PM',
  Sat: '11AM - 10PM',
  Sun: '11AM - 8PM'
}

export default function FloatingBar() {
  const todayName = daysOfWeek[new Date().getDay()]
  const [selectedDay, setSelectedDay] = useState(todayName)
  const [dismissed, setDismissed] = useState(false)
  const scrollDirection = useScrollDirection()
  const activeIndex = daysOfWeek.indexOf(selectedDay)

  // Dismiss applies to this page-view only — a refresh brings the bar back.
  const handleDismiss = () => {
    setDismissed(true)
  }

  const hidden = dismissed || scrollDirection === 'down'

  return (
    <div className={`floating-bar ${hidden ? 'floating-bar--hidden' : ''}`}>
      <button
        type="button"
        className="floating-bar__close"
        aria-label="Hide visit bar"
        onClick={handleDismiss}
      >
        ×
      </button>
      {/* Location Block */}
      <div className="floating-bar__location">
        <div className="location-header">
          <div className="location-name">Lake Gaston, NC</div>
        </div>
        <div className="location-details">
          <div className="address">3358 River Rd, Henrico, NC 27842</div>
          <div className="phone">(252) 270-5233</div>
        </div>
      </div>

      {/* Divider */}
      <div className="bar-divider-slot" aria-hidden="true">
        <div className="bar-divider" />
      </div>

      {/* Schedule Block */}
      <div className="floating-bar__schedule">
        <ul className="day-tabs">
          {daysOfWeek.map((day, i) => (
            <li
              key={day}
              className={i === activeIndex ? 'active' : ''}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </li>
          ))}
        </ul>
        <div className="hours-block">
          <div className="hours-label">Today&apos;s Hours</div>
          <div className="hours">{hoursByDay[selectedDay]}</div>
        </div>
      </div>

      {/* Divider */}
      <div className="bar-divider-slot" aria-hidden="true">
        <div className="bar-divider" />
      </div>

      {/* Actions Block */}
      <div className="floating-bar__actions">
        {/* Social Icons */}
        <div className="social-icons">
          <a
            href="https://www.facebook.com/LakesideMiniGolf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={fbIcon} alt="Facebook" />
          </a>
          <a
            href="https://www.instagram.com/lakesideminigolf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={instaIcon} alt="Instagram" />
          </a>
        </div>

        {/* The Experience link */}
        {/* <a href="/experience" className="action-link">
          The Experience
        </a> */}

        {/* Contact Us button */}
        <a
          className="cta-link"
          href={
            'mailto:lakesideminigolf@gmail.com'
            + '?subject=' + encodeURIComponent('Inquiry from Website')
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="action-btn">Plan Your Visit →</button>
        </a>

      </div>
    </div>
  )
}
