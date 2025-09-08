import React from 'react'
import './Contact.css'
import msgIcon from '../../assets/edu/msg-icon.png'
import mailIcon from '../../assets/edu/mail-icon.png'
import phoneIcon from '../../assets/edu/phone-icon.png'
import locationIcon from '../../assets/edu/location-icon.png'
import LazyGoogleMap from './LazyGoogleMap'

const Contact = () => (
  
  <section className="contact">
            {/* Centered Contact Us heading */}
    <div className="contact-center">
      <h3>CONTACT US</h3>
    </div>
    {/* Column 1: Message & Info */}
    <div className="contact-col">
      
      <h3 className="contact-heading">
         
      </h3>
      <p className="contact-text">
        Feel free to reach out through the contact form or find our contact
        information below. Your feedback, questions, and suggestions are
        important to us as we strive to provide exceptional service to our
        community.
      </p>
      <ul className="contact-list">
        <li>
          <img src={mailIcon} alt="" />
           <a
      href={"mailto:lakesideminigolf@gmail.com" + "?subject=" + encodeURIComponent("Inquiry from Website")
    + "&body=" + encodeURIComponent("Hi there,\n\nI’d like to ...")
  }
    style={{ color: 'inherit', textDecoration: 'none' }}
  >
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



    {/* Column 2: Map */}
    <div className="contact-col">
      <h3 className="contact-heading">
        
      </h3>
      <LazyGoogleMap />
    </div>
  </section>
)

export default Contact
