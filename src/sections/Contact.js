import React from 'react';

const Contact = () => {
  return (
    <section  className="contact" id="contact" >
      <h2 data-aos="fade-up" >Get in Touch...</h2>
      <div data-aos="fade-up" className="contact-card">
        <img
          src={process.env.PUBLIC_URL + '/assets/contact-decor.png'}
          alt="decorative"
          className="contact-decor"
        />
        <div className="contact-box">
          <label>Name
            <input type="text" placeholder="Type here..." />
          </label>
          <label>Mail id
            <input type="email" placeholder="Type here..." />
          </label>
          <label>Message
            <textarea placeholder="Type here..." rows="4"></textarea>
          </label>
          <a href="mailto:thejasvaniownfreelancer@gmail.com" className="btn send">
            SEND MESSAGE
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
