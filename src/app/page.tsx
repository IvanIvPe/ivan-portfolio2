import { About } from "@/components/sections/About";
import { ClientWork } from "@/components/sections/ClientWork";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Intro } from "@/components/sections/Intro";
import { Projects } from "@/components/sections/Projects";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[880px] px-5">
      <Intro />
      <Experience />
      <ClientWork />
      <Projects />
      <About />
      <Contact />
    </div>
  );
}
