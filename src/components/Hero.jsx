import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Hero.css";
import Navbar from "./Navbar";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [clicked, setClicked] = useState(false); // new state

  const features = [
    "Luxury Craft",
    "Timeless Design",
    "Elegant Finish",
    "Precision Built",
    "Classic Style",
    "Bold Statement",
    "Premium Quality",
  ];
  useEffect(() => {
    gsap.to(".hero-watch", {
      scrollTrigger: {
        trigger: ".section1",
        start: "top center", 
        end: "top top",     
        scrub: true,
      },
      x: 80,   
      y: 900,   
      scale: 0.9, 
      ease: "power2.out",
    });
  }, []);
  

  const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.5 } } };
  const navbarVariants = { hidden: { y: -120, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 60, damping: 18, duration: 1 } } };
  const watchVariants = { hidden: { y: 150, opacity: 0, scale: 0.95 }, visible: { y: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 50, damping: 15, duration: 1.2 } } };
  const h1Variants = { hidden: { y: -100, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 70, damping: 14, duration: 1, delay: 1.3 } } };
  const leftVariants = { hidden: { y: 100, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 40, damping: 20, duration: 1.5, delay: 2.2 } } };
  const rightVariants = { hidden: { x: 120, opacity: 0 }, visible: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 60, damping: 15, duration: 1 } } };
  const featureContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };
  
  const featureItem = {
    hidden: { x: 120, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 50, damping: 15 },
    },
  };
    const boxTopVariants = {
      hidden: { y: -200, opacity: 0 },
      show: {
        y: 0, 
        duration: 9.5,
        opacity: 1,
        transition: { type: "spring", stiffness: 80, damping: 18 }
      },
    };
  
    const textExitVariants = {
      initial: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -200, transition: { duration: 1.5, ease: "easeInOut" } },
    };
  
    const featureExitVariants = {
      initial: { opacity: 1, x: 0 },
      exit: (i) => ({
        opacity: 0,
        x: i % 2 === 0 ? -200 : 200, 
        transition: { duration: 1.5, ease: "easeInOut" },
      }),
    };
  
    const sectionImgVariants = {
      initial: { x: 0, opacity: 1 },
      exit: { x: -300, opacity: 0, transition: { duration: 1, ease: "easeInOut" } },
    };
  
  return (
    <>
      <motion.div
        className="hero"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={navbarVariants}>
          <Navbar />
        </motion.div>

        <motion.div className="hero-left-wrapper">
          <motion.div
            className="hero-left-inner"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 40, damping: 20, duration: 1.5, delay: 2.2 }}
          >
            Because time is valuable!
          </motion.div>
        </motion.div>

        <div className="hero-content">
          <motion.div className="hero-watch-wrapper" variants={watchVariants}>
            <img src="/images/watch.png" alt="Luxury Watch" className="hero-watch" />
          </motion.div>
          <motion.h1 variants={h1Variants}>WRIST WATCH</motion.h1>
        </div>

        <motion.div className="hero-right" variants={rightVariants}>
          <p>
            Discover timeless elegance with our exclusive collection of wrist
            watches crafted for those who value every second.
          </p>
          <button className="hero-btn">Shop Now</button>
        </motion.div>
      </motion.div>
      <div className="section1">
  <div className="section1-content">

    <motion.h1
      variants={textExitVariants}
      initial="initial"
      animate={clicked ? "exit" : "initial"}
    >
      Where Time Meets Luxury
    </motion.h1>

    <motion.img
      src="./images/box-top.png"
      alt=""
      className="box-top"
      variants={boxTopVariants}
      initial="hidden"
      animate={clicked ? "show" : "hidden"}
    />

    <motion.div
      className="section1-right"
      initial="initial"
      animate={clicked ? "exit" : "initial"}
    >
      {features.map((feature, index) => (
        <motion.div
          key={index}
          className="feature"
          custom={index}
          variants={featureExitVariants}
        >
          <p>{feature}</p>
          <span className="line"></span>
        </motion.div>
      ))}
    </motion.div>

    <img src="./images/box.png" alt="" className="box-bottom" />
  </div>

  <motion.div
    className="get-now-btn"
    onClick={() => setClicked(true)}
    initial={{ y: 0, opacity: 1 }}
    animate={clicked ? { y: 80, opacity: 0 } : { y: 0, opacity: 1 }}
    transition={{ duration: 1, ease: "easeInOut" }}
  >
    Wrap Now
  </motion.div>

  <motion.h2
  className="wear"
    initial={{ x: -200, opacity: 0 }}
    animate={clicked ? { x: 0, opacity: 1 } : { x: -200, opacity: 0 }}
    transition={{ duration: 1.2, ease: "easeInOut", delay: 1.2 }}
  >
  Luxury, Wrapped Just for You!
  </motion.h2>

  <motion.div
  className="it"
    initial={{ x: 200, opacity: 0 }}
    animate={clicked ? { x: 0, opacity: 1 } : { x: 200, opacity: 0 }}
    transition={{ duration: 1.2, ease: "easeInOut", delay: 1.5 }}
  >
   <h3> Because Time Is the Best Gift</h3>
   <button>Buy Now</button>
  </motion.div>
</div>


    </>
  );
};

export default Hero;
