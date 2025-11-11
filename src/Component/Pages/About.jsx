
import "./About.css";

const About = () => {
  return (
    <section id="About">
      <div className="container">
        <div className="title_heading">
          <h3>What We Do For You</h3>

          <p>
            Simpliyfing the Journey of buying,selling,rentin properties.Our
            expert team provides comprehensive real estate solutions tailored to
            your need.
          </p>
        </div>
        <div className="about_box_wrapper">
          {/* -------------Property Sale--------- */}

          <div className="about_box">
            <div className="about_icon">01</div>
            <div className="box_content ">
              <h5>Property Sale</h5>
              <p>
                Find your perfect home or investment with our exclusive property
                listings. From luxury villas to modern apartments, we help you
                own the space you’ve always dreamed of.
              </p>
            </div>
          </div>

          {/* -------------Property Rentaly--------- */}

          <div className="about_box">
            <div className="about_icon Rental">02</div>
            <div className="box_content ">
              <h5>Property Rental</h5>
              <p>
                Discover comfortable, affordable rentals in prime locations.
                Whether for living or business, we make finding the right space
                simple and stress-free.
              </p>
            </div>
          </div>

          {/* -------------Commercial Property--------- */}

          <div className="about_box">
            <div className="about_icon Commercial">03</div>
            <div className="box_content ">
              <h5>Commercial Property</h5>
              <p>
                Discover comfortable, affordable rentals in prime locations.
                Whether for living or business, we make finding the right space
                simple and stress-free.
              </p>
            </div>
          </div>

          {/* -------------Residential Property--------- */}

          <div className="about_box">
            <div className="about_icon Residential">04</div>
            <div className="box_content ">
              <h5>Residential Property</h5>
              <p>
                Experience modern living in thoughtfully designed homes. Our
                residential properties blend comfort, style, and convenience —
                made just for you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
