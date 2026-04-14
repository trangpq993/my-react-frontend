import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Home2 from "./Home2";
import Home3 from "./Home3";
import Blog from "./CleanMamaStylePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home2" element={<Home2 />} />
      <Route path="/home3" element={<Home3 />} />
      <Route path="/blog" element={<Blog />} />
    </Routes>
  );
}

export default App;