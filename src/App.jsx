import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CEOProfile from "./pages/CEOProfile";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ceo" element={<CEOProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
