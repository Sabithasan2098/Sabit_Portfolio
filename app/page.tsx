import Banner from "@/app/components/banner/Banner";
import Skills from "@/app/components/skills/Skills";
import About from "./components/about/About";
import Projects from "./components/projects/Projects";
import Education from "./components/education/Education";
import Contact from "./components/contact/Contact";

// icons

export default function Home() {
  return (
    <div className=" md:max-w-7xl md:mx-auto ">
      <Banner />

      <About />

      <Skills />

      <Projects />

      <Education />

      <Contact />
    </div>
  );
}
