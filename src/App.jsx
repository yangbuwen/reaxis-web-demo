// Import the stylesheet once so every component can use the same class names.
import "./App.css";

// Import each reusable page section from the components folder.
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WearingExperience from "./components/WearingExperience";
import Showcase from "./components/Showcase";
import AppExperience from "./components/AppExperience";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";

// App is the main component that puts the page sections together.
function App() {
  return (
    <>
      <Navbar />
      <main className="app">
        <Hero />
        <WearingExperience />
        <Showcase />
        <AppExperience />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}

// export default lets the rest of the React app render this main component.
export default App;
