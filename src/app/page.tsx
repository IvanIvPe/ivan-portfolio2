import { Experience } from "@/components/sections/Experience";
import { Intro } from "@/components/sections/Intro";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[880px] px-5">
      <Intro />
      <Experience />
    </div>
  );
}
