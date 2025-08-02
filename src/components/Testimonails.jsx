import React from "react";

import ProfilePic from "../assets/john-doe-image.png";
import { AiFillStar } from "react-icons/ai";
const Testimonails = () => {
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <span className="primary-subheading">Testimonial</span>
        <span className="primary-heading">What They Are Saying</span>
        <samp className="primary-text">
          Lorem ipsum dolor sit amet consectetur. Non tincidunt magna non et
          elit. Dolor turpis molestie dui magnis facilisis at fringilla quam.
        </samp>
      </div>
      <div className="testimonial-section-bottom">
        <img src={ProfilePic} alt="" />
        <span className="primary-text">
          Lorem ipsum dolor sit amet consectetur. Non tincidunt magna non et
          elit. Dolor turpis molestie dui magnis facilisis at fringilla quam.
        </span>
        <div className="testimonials-stars-container">
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
        </div>
        <span className="primary-heading">John Doe</span>
      </div>
    </div>
  );
};

export default Testimonails;
