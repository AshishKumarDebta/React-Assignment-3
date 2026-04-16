import StatusCard from "./StatusCard";
import Header from "./Header";
import Footer from "./Footer";
import NavLink from "./NavLink";
import "./index.css";

function App() {
  return (
    <div>
      <h2>Exercise 1</h2>
      <button className="btn">Click Me</button>

      <h2>Exercise 2</h2>
      <StatusCard type="success" />
      <StatusCard type="error" />

      <h2>Exercise 3</h2>
      <Header />
      <Footer />

      <h2>Exercise 4</h2>
      <NavLink />
    </div>
  );
}

export default App;