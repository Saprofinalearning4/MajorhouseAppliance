import React, { useState } from "react";

const About = () => {

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      q: "What is Appliance Hub?",
      a: "Appliance Hub is a modern online marketplace for high-quality home electronics and appliances such as TVs, fridges, microwaves, washing machines, and more."
    },
    {
      q: "Do you deliver appliances?",
      a: "Yes, we provide reliable delivery services depending on your location and product availability."
    },
    {
      q: "Can I return an appliance?",
      a: "Yes, returns are allowed within a specified period if the product meets the return policy conditions."
    },
    {
      q: "How do I place an order?",
      a: "Simply browse appliances, add your preferred items to the cart, and proceed to checkout using the available payment options."
    }
  ];

  return (
    <div style={{ backgroundColor: "black", color: "#d6d0c9", padding: "60px 20px" }}>

      <div className="container">

        {/* TITLE */}
        <h2 className="text-center mb-4" style={{ fontFamily: "Georgia, serif", color: "#fff" }}>
          About Appliance Hub
        </h2>

        <div className="text-center mb-5">
          <span style={{ borderBottom: "2px solid rgba(255,255,255,0.2)", paddingBottom: "5px" }}>
            Powering modern homes with smart appliances
          </span>
        </div>

        <div>
          <p
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              fontSize: "16px",
              lineHeight: "1.9",
              fontFamily: "Georgia, serif",
              color: "#cfc7bf"
            }}
          >
            Appliance Hub is a modern digital marketplace dedicated to transforming how people discover and experience home electronics and appliances. We bring together a wide range of high-quality products designed to make everyday life easier, more efficient, and more comfortable.

            <br /><br />

            From essential kitchen appliances like microwaves, ovens, and blenders, to home essentials such as refrigerators, washing machines, air conditioners, and smart TVs — we provide everything needed to build a fully equipped modern home.

            <br /><br />

            We believe that home appliances are not just tools, but essential parts of a convenient and connected lifestyle. Every product listed on Appliance Hub is carefully selected based on performance, durability, energy efficiency, and modern design.

            <br /><br />

            Our mission is to simplify the shopping experience by offering a trusted platform where customers can easily explore, compare, and purchase appliances from top brands in one place. We focus on convenience, reliability, and affordability.

            <br /><br />

            Whether you are upgrading your kitchen, furnishing a new home, or replacing old devices, Appliance Hub ensures that you find the right appliance for your needs with ease and confidence.

            <br /><br />

            We are continuously improving our platform by introducing smarter search tools, personalized recommendations, and future AI-driven assistance to help customers make better purchasing decisions.

            <br /><br />

            Our vision is to become a leading global marketplace for home electronics and appliances, delivering innovation, quality, and trust to every household.
          </p>
        </div>

        {/* MISSION / VISION / VALUES */}
        <div className="row text-center mb-5">

          <div className="col-md-4 mb-3">
            <div className="about-card">
              <h5>Mission</h5>
              <p>
                To provide reliable, energy-efficient, and high-quality home appliances that improve everyday living.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="about-card">
              <h5>Vision</h5>
              <p>
                To become a global leader in home electronics and appliance distribution with innovation and trust.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="about-card">
              <h5>Values</h5>
              <p>
                Quality, innovation, energy efficiency, affordability, and customer satisfaction.
              </p>
            </div>
          </div>

        </div>

        {/* FAQ SECTION */}
        <h3 className="text-center mb-4" style={{ fontFamily: "Georgia, serif", color: "#fff" }}>
          Frequently Asked Questions
        </h3>

        <div className="faq-container">

          {faqs.map((item, index) => (
            <div key={index} className="faq-item">

              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                {item.q}
                <span>{openIndex === index ? "−" : "+"}</span>
              </div>

              {openIndex === index && (
                <div className="faq-answer">
                  {item.a}
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default About;