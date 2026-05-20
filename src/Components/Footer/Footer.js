import React, { useState } from 'react';
import './Footer.css'
import Terms from '../Policy/Terms'
import Modal from '../Policy/Modal'

const Footer = () => {
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <div className='footer'>
      <p>© 2026 4klabs. All Rights Reserved.</p>
      <ul>
        <li>
          <button onClick={() => setIsTermsOpen(true)} className="link-button">
            Terms of Service
          </button>
        </li>
        <li>
          <button onClick={() => setIsPrivacyOpen(true)} className="link-button">
            Privacy Policy
          </button>
        </li>
      </ul>

      <Modal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)}>
        <Terms section="terms" />
      </Modal>

      <Modal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)}>
        <Terms section="privacy" />
      </Modal>
    </div>
  );
};

export default Footer;

