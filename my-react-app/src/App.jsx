import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Mainpage from "./components/Mainpage";
import ExperienceDetails from "./components/ExperienceDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Mainpage />} />

        {/* Experience Details Page */}
        <Route
          path="/experience/:id"
          element={<ExperienceDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;