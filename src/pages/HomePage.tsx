import Header from "../components/Header";
import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import ApplicationsGrid from "../components/ApplicationsGrid";
import MigrationSection from "../components/MigrationSection";
import ArchitectureSection from "../components/ArchitectureSection";
import WorkflowSection from "../components/WorkflowSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <ApplicationsGrid />
        <MigrationSection />
        <ArchitectureSection />
        <WorkflowSection />
      </main>
      <Footer />
    </div>
  );
}
