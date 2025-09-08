import React, { useState } from 'react'
import './FloatingBar.css'

import fbIcon from '../../assets/Lakeside/facebook.png'
import instaIcon from '../../assets/Lakeside/instagram.png'

const daysOfWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
const jsDayNameMap = { 0:'Sun',1:'Mon',2:'Tue',3:'Wed',4:'Thu',5:'Fri',6:'Sat' }
const hoursByDay = {
  Mon: 'Closed',
  Tue: 'Closed',
  Wed: 'Closed',
  Thu: 'Closed',
  Fri: '4 PM - 9 PM',
  Sat: '11 AM - 9 PM',
  Sun: '11 AM - 8 PM'
}

export default function FloatingBar() {
  const todayName = jsDayNameMap[new Date().getDay()]
  const [selectedDay, setSelectedDay] = useState(todayName)
  const activeIndex = daysOfWeek.indexOf(selectedDay)

  return (
    <div className="floating-bar">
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
        <div className="hours">{hoursByDay[selectedDay]}</div>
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
          href={
            'mailto:lakesideminigolf@gmail.com'
            + '?subject=' + encodeURIComponent('Inquiry from Website')
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="action-btn">Contact Us →</button>
        </a>

        {/* Powered by */}
        <div className="powered-by">
          powered by&nbsp;{' '}
          <a
            href="https://4klabs.net"
            target="_blank"
            rel="noopener noreferrer"
          >
            4K Labs
          </a>
        </div>
      </div>
    </div>
  )
}
