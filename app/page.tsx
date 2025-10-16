import Image from "next/image";
// import HeroSection from "../components/HeroSection";
import Career from "@/components/career";
import Who_we_are from "@/components/Who_we_are";
import Where_we_belong from "@/components/Where_we_belong";
import How_we_act from "@/components/How_we_act";
import About from "@/components/about";
import Featured_jobs from "@/components/Featured_jobs";
import Minix_in_a_Minute from "@/components/Minix_in_a_Minute";
import Footer from "@/components/footer";
// import Home1 from "@/components/Home1";
export default function Home() {
  return (
  <div>
    {/* <HeroSection /> */}
    <Career />
    <Who_we_are/>
    <Where_we_belong/>
    <How_we_act/>
   
    {/* <About/> */}
    <Featured_jobs/>
     <Minix_in_a_Minute/>
     <Footer/>
     
    {/* <Home1 /> */}
  </div>
  );
}
