// import SmoothScroll from "./components/SmoothScroll";
// import Header from "./components/Header";
// import Residence from "./components/Residence";
// import Reviews from "./components/Reviews";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";
// import HeroGallery from "./components/Hero";
// import RoomWalkthrough from "./components/RoomWalkthrough";

// export default function Home() {
//   return (
//     <SmoothScroll>
//       <Header />
//       <main id="top">
//         <HeroGallery />
//         <Residence />
//         {/* <section className="relative h-[220vh]">
//           <div className="sticky top-0 h-[100svh] overflow-hidden">
//             <RoomWalkthrough />
//           </div>
//         </section> */}

//         <RoomWalkthrough />
//         <Reviews />
//         <Contact />
//       </main>
//       <Footer />
//     </SmoothScroll>
//   );
// }

import SmoothScroll from "./components/SmoothScroll";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Header from "./components/Header";
import HeroGallery from "./components/Hero";
import RoomWalkthrough from "./components/RoomWalkthrough";
import Residence from "./components/Residence";
import TheHouse from "./components/TheHouse";
import Concierge from "./components/Concierge";
import FAQ from "./components/FAQ";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";

export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <CustomCursor />
      <Header />
      <main id="top">
        <HeroGallery />
        <RoomWalkthrough />
        <Residence />
        <TheHouse />
        <Concierge />
        <FAQ />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </SmoothScroll>
  );
}
