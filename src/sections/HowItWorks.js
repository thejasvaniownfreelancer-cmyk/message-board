import React, { useEffect, useRef } from 'react';

const HowItWorks = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll('.step-card');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.3 }
    );
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const steps = [
    { title: 'Post Your Work', img: process.env.PUBLIC_URL + '/assets/step1.png', className: 'step-img-1' },
    { title: 'Verification in Progress', img: process.env.PUBLIC_URL + '/assets/step2.png', className: 'step-img-2' },
    { title: 'Approval & Display', img: process.env.PUBLIC_URL + '/assets/step3.png', className: 'step-img-3' }
  ];

  return (
    <section className="how-it-works" ref={sectionRef}>
      <h2 className="works-title">How It Works...</h2>
      <div className="steps">
        {steps.map((s, i) => (
          <div className="step-card" key={i}>
            <div className={`step-img ${s.className}`}>
              <img src={s.img} alt={s.title} />
            </div>
            <div className="step-title">{s.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
