import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Companies from "@/components/Companies";
import PopularCourses from "@/components/PopularCourses";
import LiveClasses from "@/components/LiveClasses";
import Testimonials from "@/components/Testimonials";
import BecomeInstructor from "@/components/BecomeInstructor";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Companies />
        <PopularCourses />
        <LiveClasses />
        <Testimonials />
        <BecomeInstructor />
      </main>
      <Footer />
    </>
  );
}
