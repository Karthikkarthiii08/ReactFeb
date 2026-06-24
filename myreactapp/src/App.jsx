import Home from "./Home";
import About from "./About";

import Homeclass from "./Classcomponents/Homeclass";
import Aboutclass from "./Classcomponents/Aboutclass";
import Greeting from "./Greeting";

function App() {
  let name = "karthik";
  let age = 21;
  return (
    <div>
      <h1>Hello Everyone Welcome to React</h1>
      <h4>Learning React step by step.</h4>

      <Home />
      <About />
      <Homeclass />
      <Aboutclass />
      <Greeting fn={name} a={age} favcolor="Green" />
    </div>
  );
}

export default App;