import React, { useEffect, useRef } from 'react';

import './Terms.css'; // Optional for styling

const Terms = ({ section }) => {
  const privacyRef = useRef(null);

  useEffect(() => {
    if (section === 'privacy' && privacyRef.current) {
      // Delay scroll slightly to allow modal to render
      setTimeout(() => {
        privacyRef.current.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [section]);

  return (


    <div className="terms-container" >
      <h1>Terms and Conditions (ToS)</h1>
      <p><strong>Last updated:</strong> July 24, 2025</p>

      <h2>Interpretation and Definitions</h2>
      <h3>Definitions</h3>
      <ul>
        <li><strong>Company:</strong> Lakeside Minigolf, 3358 River Rd, Henrico, NC 27842</li>
        <li><strong>Service:</strong> The website at <a href="https://www.lakesideminigolf.com" target="_blank" rel="noopener noreferrer">https://www.lakesideminigolf.com</a></li>
        <li><strong>4K Labs:</strong> Service provider and host, 136 Stable Rd, Tarboro, NC 27886</li>
        <li><strong>You:</strong> The individual accessing or using the Service</li>
      </ul>

      <h3>Acknowledgment</h3>
      <p>
        These Terms constitute an agreement between You and Lakeside Minigolf. The website is built and hosted by 4K Labs. By using the Service, you agree to these Terms. If not, please discontinue use. You must be over 18 to use the Service.
      </p>

      <h3>Ownership of Content and Trademarks</h3>
      <p>
        Branding and customer-facing content are property of Lakeside Minigolf. The underlying website and infrastructure belong to 4K Labs and are used under license.
      </p>

      <h3>Feedback and Suggestions</h3>
      <p>
        Any feedback submitted may be used without obligation to provide credit or compensation.
      </p>

      <h3>Limitation of Liability</h3>
      <p>
        To the fullest extent permitted by law, neither Lakeside Minigolf nor 4K Labs shall be liable for indirect or consequential damages.
      </p>

      <h3>"AS IS" and "AS AVAILABLE" Disclaimer</h3>
      <p>
        The Service is provided without warranties of any kind. We make no guarantees of uptime or performance.
      </p>

      <h3>Changes to These Terms</h3>
      <p>
        We reserve the right to modify these Terms. Updates will appear on this page.
      </p>

      <h3>Contact Us</h3>
      <p>📧 Email: <a href="mailto:lakesideminigolf@gmail.com">lakesideminigolf@gmail.com</a></p>

      <hr style={{ margin: '3rem 0' }} />

      <h1 ref={privacyRef}>Privacy Policy</h1>

      <p><strong>Last updated:</strong> July 24, 2025</p>

      <h3>Who We Are</h3>
      <ul>
        <li><strong>Business:</strong> Lakeside Minigolf</li>
        <li><strong>Address:</strong> 3358 River Rd, Henrico, NC 27842</li>
        <li><strong>Website:</strong> <a href="https://www.lakesideminigolf.com" target="_blank" rel="noopener noreferrer">https://www.lakesideminigolf.com</a></li>
        <li><strong>Hosting:</strong> 4K Labs, Tarboro, NC</li>
      </ul>

      <h3>Information We Collect</h3>
      <ul>
        <li>Contact info: name, email, phone</li>
        <li>Usage data: IP, browser, etc.</li>
        <li>Cookies for functionality</li>
      </ul>

      <h3>Use of Data</h3>
      <p>We use your data to respond to inquiries, improve the site, and analyze traffic.</p>

      <h3>Cookies</h3>
      <p>We use both session and persistent cookies. You can disable them in your browser settings.</p>

      <h3>Data Sharing</h3>
      <p>We do not sell or rent data. Data is only shared with trusted services or as required by law.</p>

      <h3>Data Retention</h3>
      <p>We keep your data only as long as necessary for operations or legal reasons.</p>

      <h3>Children’s Privacy</h3>
      <p>We do not knowingly collect data from children under 13. If we learn we have, it will be deleted.</p>

      <h3>Security</h3>
      <p>We use best practices but cannot guarantee complete security of your data.</p>

      <h3>Changes to This Policy</h3>
      <p>Any updates to the Privacy Policy will appear on this page with an updated date.</p>

      <h3>Contact</h3>
      <p>📧 Email: <a href="mailto:lakesideminigolf@gmail.com">lakesideminigolf@gmail.com</a></p>
    </div>
  );
};

export default Terms;
