// Import the stylesheet once so every component can use the same class names.
import "./App.css";

// Import each reusable page section from the components folder.
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Showcase from "./components/Showcase";
import AppExperience from "./components/AppExperience";

// App is the main component that puts the page sections together.
function App() {
  return (
    <main className="app">
      <Hero />
      <Problem />
      <Solution />
      <Showcase />
      <AppExperience />
    </main>
  );
}

// export default lets the rest of the React app render this main component.
export default App;