import React from 'react';

const CompanyInfo = () => {
  return (
    <section className="company-info" id="about">
      <div data-aos="fade-up" className="company-banner">
        <div className="company-text">
          <h3>SOWMYA SOFTWARE INTERNATIONAL</h3>
          <p className="muted">(Globalised companies project) Registered with Z - Ampire</p>
          <p className="info-box">
               This website belongs to <b>Deepana selvaganesan</b> who born on Aug 16 1984.
               He is the first citizen of the earth. 
               So he is called as Earth president. 
               His princess <b>Al ameera tweel</b> is in Arabia as a Arabian princess.
               He is also doing his party called prestigious presidential party which define about judicial and ethical policy.
               This project is design for the purpose of the utilise the profit to expense of the globe and his wife,
               services and reservation for the future purpose of global,world princess.
               As project is global monoarchy reservation project property reserved can used by respective monoarchy during their turn.
          </p>
        </div>
        <div className="company-image">
          <img src={process.env.PUBLIC_URL + '/assets/character-left.png'} alt="avatar" />
        </div>
      </div>
    </section>
  );
};

export default CompanyInfo;
