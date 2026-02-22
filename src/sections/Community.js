import React from 'react';

const Community = () => {
  return (
    <section className="community" id="visitors">
      <div data-aos="fade-up" className="community-card">
        <div className="community-illustration">
          <img src={process.env.PUBLIC_URL + '/assets/community.png'} alt="community" />
        </div>
        <div className="community-content">
          <h3 data-aos="fade-left" >Community...</h3>
          <p data-aos="fade-left">Join our growing network of verified creators and satisfied customers. Together, we're building a transparent and trustworthy work platform.</p>
          <button className="btn primary">Join Now</button>
        </div>
      </div>
    </section>
  );
};

export default Community;
