import React from 'react'
import './Section1.css'

const Section1 = () => {
  const features = [
    "Luxury Craft",
    "Timeless Design",
    "Elegant Finish",
    "Precision Built",
    "Classic Style",
    "Bold Statement",
    "Premium Quality"
  ];

  return (
    <div className="section1">
      <h1>Where Time Meets Luxury</h1>
      <img src="./images/box.png" alt="" className="box-bottom" />

      <div className="section1-right">
  {features.map((feature, index) => (
    <div className="feature" key={index}>
      <p>{feature}</p>
      <span className="line"></span>
    </div>
  ))}
</div>

    </div>
  );
};

export default Section1;
