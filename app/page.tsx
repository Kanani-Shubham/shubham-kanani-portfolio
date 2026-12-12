import Hero from "@/components/ui/elias-author-hero";
import {
  About,
  History,
  Showcase,
  Contact,
  ShowJournal,
} from "@/components/sections";
import { projects } from "@/content/projects";
import ReadingMorphCard from "@/components/ui/reading-morph-card";
import dynamic from "next/dynamic";
const Lab = dynamic(() => import("@/components/ui/cold-email-crowd-hero"));
export default function Home() {
  return (
    <>
      <Hero />
      <section id="work" className="work">
        <div className="wrap">
          <div className="workHeading">
            <div>
              <div className="label">Selected projects</div>
              <h2>
                What I’ve <em>built.</em>
              </h2>
            </div>
            <a className="btn" href="/projects/">
              All projects ({projects.length})
            </a>
          </div>
          <div className="featured">
            {[0, 1, 2, 4].map((i) => (
              <ReadingMorphCard project={projects[i]} key={i} />
            ))}
          </div>
        </div>
        <Showcase />
      </section>
      <About />
      <Lab />
      <History />
      <ShowJournal />
      <Contact />
    </>
  );
}
