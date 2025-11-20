import Header from "../../Components/header";
import HeroSection from "./heroSection";
import MapPreview from "./mapPreview";
import ProjectsSection from "./projectsSection";
import HowItWorks from "./howItWorks";
import Footer from "../../Components/footer";


export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 space-y-12">
          <HeroSection />
          <MapPreview />
          <ProjectsSection />
          <HowItWorks />
        </div>
      </main>
      <Footer />
    </div>
  );
}
