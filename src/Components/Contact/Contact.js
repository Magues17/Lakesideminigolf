import React from 'react'
import './Contact.css'
import mailIcon from '../../assets/edu/mail-icon.png'
import phoneIcon from '../../assets/edu/phone-icon.png'
import locationIcon from '../../assets/edu/location-icon.png'
import LazyGoogleMap from './LazyGoogleMap'

const mailtoHref =
  'mailto:lakesideminigolf@gmail.com' +
  '?subject=' + encodeURIComponent('Inquiry from Website') +
  '&body=' + encodeURIComponent('Hi there,\n\nI\'d like to ...');

const Contact = () => (
  <section className="contact">
    <div className="contact-center">
      <h3>CONTACT US</h3>
    </div>

    <div className="contact-col">

      <p className="contact-text">
        Feel free to reach out through the contact form or find our contact
        information below. Your feedback, questions, and suggestions are
        important to us as we strive to provide exceptional service to our
        community.
      </p>
      <ul className="contact-list">
        <li>
          <img src={mailIcon} alt="" />
          <a href={mailtoHref} style={{ color: 'inherit', textDecoration: 'none' }}>
            lakesideminigolf@gmail.com
          </a>
        </li>
        <li>
          <img src={phoneIcon} alt="" />
          (252) 270-5233
        </li>
        <li>
          <img src={locationIcon} alt="" />
          3358 River Rd, Henrico, NC 27842
        </li>
      </ul>
    </div>

    <div className="contact-col">

      <LazyGoogleMap />
    </div>
  </section>
)

export default Contact
