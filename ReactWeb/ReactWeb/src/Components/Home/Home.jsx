import About from "../About/About";
import Services from "../Services/Services";
import Contact from "../Contact/Contact";
import "./Home.css";
import User from "../User/User";

export default function Home() {
  return (
    <div className="Home">
      <h1>Welcome to Our Website</h1>
      <p>
        We are glad to have you here. Explore our services and feel free to
        reach out!
      </p>
      <About />
      <Services />
      <Contact />
      <User />
    </div>
  );
}
