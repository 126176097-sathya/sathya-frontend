import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [cars, setCars] = useState([]);
  const navigate = useNavigate();

  const loadCars = async () => {
    try {
      const resp = await axios.get("https://sathya-backend.onrender.com/cars");
      setCars(resp.data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

  return (
    <>
      <h1>🚗 Car Dealer Management</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => navigate("/add")}>Add Car</button>
        <button onClick={() => navigate("/update")}>Update Car</button>
        <button onClick={() => navigate("/delete")}>Delete Car</button>
        <button onClick={loadCars}>Refresh</button>
      </div>

      {cars.length > 0 ? (
        cars.map((car) => (
          <h3 key={car.id}>
            {car.id}. {car.name} ({car.model}) - ₹{car.price} - Warranty: {car.warranty}
          </h3>
        ))
      ) : (
        <p>No cars found</p>
      )}
    </>
  );
}

export default Home;
