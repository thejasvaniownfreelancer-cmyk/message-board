import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <h4>Project Address</h4>
        
            <b>Sowmya Software International</b><br/>
            (Globalised Companies Project)<br/>
            Registered with Z - Ampire <br/>
            Belongs to Global Monarchy<br/>
            47G, Kaniyalar Street, Arumuganeri, <br/>
            Tuticorin district, Tamilnadu, India 628202
          
        </div>
        <div>
          <h4>Support</h4>
          <p>
            <span className="footer-icon">
              {/* Phone Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="#fff" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.2.48 2.5.73 3.84.73a1 1 0 011 1V20a1 1 0 01-1 1c-10.493 0-19-8.507-19-19a1 1 0 011-1h3.5a1 1 0 011 1c0 1.34.25 2.64.73 3.84a1 1 0 01-.21 1.11l-2.2 2.2z"/>
              </svg>
            </span>
            +91 95667 11558
          </p>
          <p>
            <span className="footer-icon">
              {/* Email Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="#fff" viewBox="0 0 24 24">
                <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 2v.01L12 13 4 6.01V6h16zM4 18V8l8 5 8-5v10H4z"/>
              </svg>
            </span>
            global.monarchy.1984@gmail.com
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Customer</li>
            <li>Visitors</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© 2025 Message Board. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
