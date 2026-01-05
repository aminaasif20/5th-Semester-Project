import React from "react";
import Slider from "./slider/Slider";
import Section1 from "./Section1";
import Product1 from "../product/Product1";
import Section2 from "./Section2";
import Product2 from "../product/Product2";
import Section3 from "./Section3";
import BannerScroll from "./BannerScroll";
import Product3 from "../product/Product3";
import BottomBar from "../../component/common/BottomBar";
import Section4 from "./Section4";
import Section5 from "./Section5";






function Home() {
  return  (
    <>
   
    <Slider/>

    {/* section 1 */}
    <Section1/>
    <Product1/>
    <Section2/>
    <Product2/>
    <Section3/>
    <BannerScroll/>
    <Product3/>
    <BottomBar/>
    <Section4/>
    <Section5/>
    
    </>
  )
}

export default Home;
