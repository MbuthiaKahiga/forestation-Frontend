import HeroSection from "./heroSection";
import MapPreview from "./mapPreview";
import ProjectsSection from "./projectsSection";
import HowItWorks from "./howItWorks";


export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 flex flex-col pt-20">
      
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 space-y-12">
          <HeroSection />
          <MapPreview />
          <ProjectsSection />
          <HowItWorks />
        </div>
      </main>
      
    </div>
  );
}
