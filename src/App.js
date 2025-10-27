import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddCar from "./pages/AddCar";
import UpdateCar from "./pages/UpdateCar";
import DeleteCar from "./pages/DeleteCar";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddCar />} />
          <Route path="/update" element={<UpdateCar />} />
          <Route path="/delete" element={<DeleteCar />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
