import Navbar from "../Components/Navbar";
import Main from "../Components/Main";
import About from "../Components/About";
import Include from "../Components/Include";
import Footer from "../Components/Footer";

function Landing() {
  return (
    <div>
      <div>
        <Navbar />
      </div>

      <div>
        <Main />
      </div>

      <div>
        <About />
      </div>

      <div>
        <Include />
      </div>

      <div>
        <Footer />
      </div>
    </div>
  );
}

export default Landing;