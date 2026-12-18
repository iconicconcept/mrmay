import Home from "./pages/Home";
import Projects from "./pages/Projects";
import { Routes, Route } from "react-router";

const myText =
  "I am a Full-Stack Developer who builds complete products end to end, from clean, responsive interfaces to secure APIs, databases and payment integrations. I turn ideas into reliable, scalable web applications that solve real problems for real users.";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home text={myText} />} />
      <Route path="/projects" element={<Projects />} />
    </Routes>
  );
}

export default App;
