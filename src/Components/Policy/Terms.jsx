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
      <p><strong>Last updated:</strong> June 3, 2026</p>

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
        These Terms constitute an agreement between You and Lakeside Minigolf. The website is developed and maintained by 4K Labs and hosted on Hostinger. By using the Service, you agree to these Terms. If not, please discontinue use. You must be at least 13 years old to use the Service.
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

      <h3>Governing Law</h3>
      <p>
        These Terms shall be governed by and construed in accordance with the laws of the State of North Carolina, United States, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be resolved in the state or federal courts located in North Carolina.
      </p>

      <h3>Changes to These Terms</h3>
      <p>
        We reserve the right to modify these Terms. Updates will appear on this page.
      </p>

      <h3>Contact Us</h3>
      <p>📧 Email: <a href="mailto:lakesideminigolf@gmail.com">lakesideminigolf@gmail.com</a></p>

      <hr style={{ margin: '3rem 0' }} />

      <h1 ref={privacyRef}>Privacy Policy</h1>

      <p><strong>Last updated:</strong> June 3, 2026</p>

      <h3>Who We Are</h3>
      <ul>
        <li><strong>Business:</strong> Lakeside Minigolf</li>
        <li><strong>Address:</strong> 3358 River Rd, Henrico, NC 27842</li>
        <li><strong>Website:</strong> <a href="https://www.lakesideminigolf.com" target="_blank" rel="noopener noreferrer">https://www.lakesideminigolf.com</a></li>
        <li><strong>Hosting:</strong> Hostinger</li>
        <li><strong>Site developer:</strong> 4K Labs, Tarboro, NC</li>
      </ul>

      <h3>Information We Collect</h3>
      <ul>
        <li>Group inquiry form: name, email, phone, requested date, number of people, and any message you provide</li>
        <li>Usage data: IP address, browser type, device info, referring page, and pages visited</li>
        <li>Cookies for site functionality</li>
      </ul>

      <h3>Use of Data</h3>
      <p>We use your data to respond to inquiries, improve the site, and analyze traffic.</p>

      <h3>Cookies</h3>
      <p>We use both session and persistent cookies. You can disable them in your browser settings.</p>

      <h3>Data Sharing &amp; Third-Party Services</h3>
      <p>
        We do not sell or rent your personal data. We share data only with the third-party services listed below, which help operate the Service, and only as required by law:
      </p>
      <ul>
        <li><strong>Web3Forms</strong> — processes submissions from the group inquiry form and forwards them to us by email (<a href="https://web3forms.com/legal" target="_blank" rel="noopener noreferrer">privacy policy</a>).</li>
        <li><strong>Google (YouTube)</strong> — the hero section embeds a YouTube video; when it loads, Google may receive your IP address and device info (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>).</li>
        <li><strong>Google (Maps)</strong> — the Contact section embeds a Google Maps view; when it loads, Google may receive your IP address and device info (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>).</li>
        <li><strong>Hostinger</strong> — hosts the website; standard web-server logs (IP, user-agent, request time) are kept by the hosting provider.</li>
      </ul>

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
