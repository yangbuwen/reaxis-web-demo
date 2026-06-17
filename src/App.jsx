// Import the stylesheet once so every component can use the same class names.
import "./App.css";

// Import each reusable page section from the components folder.
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import WearingExperience from "./components/WearingExperience.jsx";
import AppExperience from "./components/AppExperience.jsx";
import ResearchStatistics from "./components/ResearchStatistics.jsx";
import FounderVision from "./components/FounderVision.jsx";
import BuildingReaxis from "./components/BuildingReaxis.jsx";
import EarlyAccessCommunity from "./components/EarlyAccessCommunity.jsx";
import Footer from "./components/Footer.jsx";

// App is the main component that puts the page sections together.
function App() {
  return (
    <>
      <Navbar />
      <main className="app">
        <Hero />
        <WearingExperience />
        <AppExperience />
        <FounderVision />
        <ResearchStatistics />
        <BuildingReaxis />
        <EarlyAccessCommunity />
      </main>
      <Footer />
    </>
  );
}

// export default lets the rest of the React app render this main component.
export default App;
