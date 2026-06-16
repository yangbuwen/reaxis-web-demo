// Import the stylesheet once so every component can use the same class names.
import "./App.css";

// Import each reusable page section from the components folder.
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import SocialProofStrip from "./components/SocialProofStrip.jsx";
import WhyReaxis from "./components/WhyReaxis.jsx";
import WearingExperience from "./components/WearingExperience.jsx";
import ReaxisPrinciples from "./components/ReaxisPrinciples.jsx";
import DesignedFor from "./components/DesignedFor.jsx";
import Showcase from "./components/Showcase.jsx";
import BuiltOnResearch from "./components/BuiltOnResearch.jsx";
import DesignedAroundBehavior from "./components/DesignedAroundBehavior.jsx";
import AppExperience from "./components/AppExperience.jsx";
import FounderVision from "./components/FounderVision.jsx";
import WhyReaxisExists from "./components/WhyReaxisExists.jsx";
import BuildingReaxis from "./components/BuildingReaxis.jsx";
import EarlyAccessCommunity from "./components/EarlyAccessCommunity.jsx";
import Waitlist from "./components/Waitlist.jsx";
import Footer from "./components/Footer.jsx";

// App is the main component that puts the page sections together.
function App() {
  return (
    <>
      <Navbar />
      <main className="app">
        <Hero />
        <SocialProofStrip />
        <WhyReaxis />
        <WearingExperience />
        <ReaxisPrinciples />
        <DesignedFor />
        <Showcase />
        <BuiltOnResearch />
        <DesignedAroundBehavior />
        <AppExperience />
        <FounderVision />
        <WhyReaxisExists />
        <BuildingReaxis />
        <EarlyAccessCommunity />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}

// export default lets the rest of the React app render this main component.
export default App;
