import Work from "./components/Work.jsx";
import "./App.css";
import About from "./components/About.jsx";
import Home from "./components/home.jsx";
import Testimonails from "./components/Testimonails.jsx";
import Conteact from "./components/Conteact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="App">
      <Home />
      <About />
      <Work />
      <Testimonails />
      <Conteact />
      <Footer />
    </div>
  );
}
export default App;
