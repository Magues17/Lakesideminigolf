// LazyGoogleMap.jsx
import React, { useRef, useState, useEffect } from 'react';
import './Contact.css';

export default function LazyGoogleMap() {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // native lazy‐load?
    if ('loading' in HTMLIFrameElement.prototype) {
      setVisible(true);
      return;
    }
    // else IntersectionObserver fallback
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="map-responsive">
      {visible && (
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3205.9256319715487!2d-77.8954564!3d36.5317885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ae07b84ad9c8cf%3A0x432937ba95f9f75a!2s3358%20River%20Rd%2C%20Henrico%2C%20NC%2027842!5e1!3m2!1sen!2sus!4v1747190772487!5m2!1sen!2sus"
          title="Lakeside Mini Golf location map"
          width="600"
          height="450"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}

      <a
        className="get-directions-btn"
        href="https://www.google.com/maps/dir/?api=1&destination=3358+River+Rd+Henrico+NC+27842"
        target="_blank"
        rel="noopener noreferrer"
      >
        Get Directions →
      </a>
    </div>
  );
}
