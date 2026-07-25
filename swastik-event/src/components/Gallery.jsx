<section className="gallery" data-aos="fade-up"></section>
import "./Gallery.css";

import gallery1 from "../assets/images/gallery1.png";
import gallery2 from "../assets/images/gallery2.png";
import gallery3 from "../assets/images/gallery3.png";
import gallery4 from "../assets/images/gallery4.png";
import gallery5 from "../assets/images/gallery5.png";
import gallery6 from "../assets/images/gallery6.png";
import gallery7 from "../assets/images/gallery7.png";
import gallery8 from "../assets/images/gallery8.png";
import gallery9 from "../assets/images/gallery9.png";
import gallery10 from "../assets/images/gallery10.png";
import gallery11 from "../assets/images/gallery11.png";
import gallery12 from "../assets/images/gallery12.png";
import gallery13 from "../assets/images/gallery13.png";
import gallery14 from "../assets/images/gallery14.png";
import gallery15 from "../assets/images/gallery15.png";
import gallery16 from "../assets/images/gallery16.png";
import gallery17 from "../assets/images/gallery17.png";
import gallery18 from "../assets/images/gallery18.png";
function Gallery() {

  return (

    <section className="gallery">

      <div className="gallery-title">

        <h4>OUR GALLERY</h4>

        <h2>Our Memorable Events</h2>

        <p>
          Take a look at some of our beautiful decorations and unforgettable celebrations.
        </p>

      </div>

      <div className="gallery-container">

        <div className="gallery-card">
          <img src={gallery1} alt="Wedding" />
        </div>

        <div className="gallery-card">
          <img src={gallery2} alt="Birthday" />
        </div>

        <div className="gallery-card">
          <img src={gallery3} alt="Fireworks" />
        </div>

        <div className="gallery-card">
          <img src={gallery4} alt="Decoration" />
        </div>

        <div className="gallery-card">
          <img src={gallery5} alt="Car Decoration" />
        </div>

        <div className="gallery-card">
          <img src={gallery6} alt="DJ Event" />
        </div>

<div className="gallery-card">
          <img src={gallery7} alt="" />
        </div>
<div className="gallery-card">
          <img src={gallery8} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery9} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery10} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery11} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery12} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery13} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery14} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery15} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery16} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery17} alt="" />
        </div>
        <div className="gallery-card">
          <img src={gallery18} alt="" />
        </div>
      </div>

    </section>

  );
}

export default Gallery;