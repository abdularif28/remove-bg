import React from "react";
import Header from "../src/component/Header"
import Steps from "../src/component/Steps";
import BgSlider from "../src/component/BgSlider";
import Testimonial from "../src/component/Testimonial";
import Upload from "../src/component/Upload";

const Home = () => {
  return (
    <div>
      <Header />
      <Steps />
      <BgSlider />
      <Testimonial />
      <Upload />
    </div>
  );
};

export default Home;
