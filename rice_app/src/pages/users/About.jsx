import React, { useRef } from 'react';
import teamMembers from '../../api/team';
import StatsSection from './StatsSection'
import Footer from '../../components/common/Footer';



const About = () => {
  const scrollRef = useRef(null);

  // Scroll handler via buttons only
  const scroll = (scrollOffset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollOffset, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* About Section */}
      <div className="text-center py-5 position-relative bg-light about-section" style={{ minHeight: '70vh' }}>
        <h1 className="fw-bold about display-4 text-light">Explore Our World</h1>
        <div
          className="mx-auto mt-2 px-4 py-2 shadow-lg rounded-4 bg-white d-inline-block"
          style={{
            transform: 'translateY(30%)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
            minWidth: '200px',
            borderRadius: '20px',
          }}
        >
          <h3 className="fw-bold m-0">
            <span style={{ color: '#38a169' }}>About</span> <span style={{ color: '#2b6cb0' }}>Us</span>
          </h3>
        </div>
      </div>

      {/* About us section  */}
    <div className="container my-5">
  <div className="row align-items-center">

    {/* Image Grid */}
    <div className="col-12 col-md-6">
      <div className="row g-3">
        <div className="col-6">
          <img
            src="src/assets/about-5.jpg"
            alt="Rice Field"
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-6">
          <img
            src="src/assets/about-6.jpg"
            alt="Rice Sacks"
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-6">
          <img 
            src="src/assets/about-8.jpg"
            alt="Harvest"
            className="img-fluid rounded shadow-sm"  style={{height:"227px"}}
          />
        </div>
        <div className="col-6">
          <img
            src="src/assets/about-7.jpg"
            alt="Rice Processing"
            className="img-fluid rounded shadow-sm"
          />
        </div>
      </div>
    </div>

    {/* About Content */}
    <div className="col-12 col-md-6 mt-4 mt-md-0">
      <h2 className="fw-bold text-success">  🌾 About Rice World</h2>
   
Rice World is your trusted destination for premium-quality rice, delivering freshness, purity, and nutrition straight from the fields to your kitchen. With a strong commitment to excellence and customer satisfaction, we specialize in sourcing, processing, and supplying a wide variety of rice that meets the diverse tastes and dietary needs of families across India.

From aromatic Basmati to nutritious Brown Rice, every grain we offer is carefully selected, hygienically processed, and quality-tested to ensure the highest standards. We work closely with local farmers and use modern milling technology to retain the natural flavor and goodness of rice.

At Rice World, our mission is to promote healthy eating and make top-quality rice accessible to every household. Whether you're a home cook, restaurant, or wholesaler — we are here to serve you with integrity and reliability.



      <h5 className="text-warning mt-4">What Drives Us</h5>
      <p>
        Our mission is to uplift small-scale farmers by offering fair pricing and a platform to showcase their produce.
        At the same time, we empower consumers to make healthier choices through transparent, traceable sourcing.
      </p>
    </div>
  </div>
</div>

       {/* about us section end  */}

      {/* Team Section */}
      <div className="container my-5 position-relative">
        <h2 className="text-center mb-4 fw-bold" style={{ color: "#6b4e16" }}> Our Team</h2>

        {/* Left Arrow */}
        <button onClick={() => scroll(-300)} className="btn btn-light bg-dark text-light position-absolute top-50 start-0 translate-middle-y z-3"
          style={{ borderRadius: '50%', boxShadow: '0 0 10px rgba(0,0,0,0.15)' }}>
          &#8249;
        </button>

        {/* Scrollable Cards (hidden scroll) */}
        <div
          ref={scrollRef}
          className="d-flex gap-3 pb-3 px-4 no-manual-scroll"
          style={{
            overflowX: 'hidden', // Hides scrollbar + disables manual scroll
            scrollBehavior: 'smooth',
          }}
        >
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="card flex-shrink-0"
              style={{
                width: '16rem',
                borderRadius: '1rem',
                boxShadow: '0 6px 12px rgba(0, 0, 0, 0.1)',
              }}
            >
              <img
                src={member.image}
                className="card-img-top"
                alt={member.name}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{member.name}</h5>
                <p className="card-text text-muted">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button onClick={() => scroll(300)}
          className="btn btn-light bg-dark text-light position-absolute top-50 end-0 translate-middle-y z-3"
          style={{ borderRadius: '50%', boxShadow: '0 0 10px rgba(0,0,0,0.15)' }}
        >
          &#8250;
        </button>
      </div>

      {/* our vision section  */}
       <div className="container my-5 d-flex justify-content-center">
      <div className="card shadow-lg p-4" style={{ maxWidth: '600px', borderRadius: '20px' }}>
        <div className="card-body text-center">
          <h2 className="card-title mb-3" style={{ color: "#6b4e16" }}>Our Vision</h2>
          <p className="card-text" style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
            To be a leading provider of premium quality rice by promoting sustainable agriculture,
            empowering local farmers, and ensuring every home experiences the taste of purity,
            tradition, and health in every grain.
          </p>
        </div>
      </div>
    </div>

 <StatsSection/>

    {/* video section  */}
     <div className='container' style={{ maxWidth: '100%', overflow: 'hidden' }}>
      <iframe className='mb-4' width="100%"height="515" src="https://www.youtube.com/embed/N4HBGQYiguA?si=qdnXF2o_Kux-0gVf"title="YouTube video player" frameBorder="0"allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>

{/* find us section */}
  <div className="card container mb-5 shadow-lg p-4 mt-4" style={{ borderRadius: "20px" }}>
    <div className="card-body">
      <h4 className="card-title mb-4 text-center" style={{ color: "#4b5320" }}>Our Location & Contact</h4>
      <div className="row g-4 align-items-center">

        {/* Map */}
        <div className="col-md-6">
          <div style={{ borderRadius: "15px", overflow: "hidden" }}>
            <iframe
              title="location-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3814.6954621070347!2d80.6185027759723!3d16.50617472745053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fab362f9eb15%3A0x56fc510a59a3db5!2sVijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1721818901836!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Contact Details */}
        <div className="col-md-6">
          <div className='mx-3'>
            <p><strong>Address:</strong><br />Ganesh Rice Mills,<br />123 Bustand Road, Vijayawada, Andhrapradesh - 613001</p>
            <p><strong>Phone:</strong> +91 7569009239</p>
            <p><strong>Email:</strong> ganesh@gmail.com</p>
            <p><strong>Working Hours:</strong><br />Mon - Sat: 9:00 AM – 6:00 PM</p>
          </div>
        </div>

      </div>
    </div>
  </div>
<Footer/>

    </>
  );
};

export default About;
