import React, { useState } from "react";
import axios from "axios";

function UpdateCar() {
  const [msg, setMsg] = useState(null);
  const [car, setCar] = useState({
    id: "",
    name: "",
    model: "",
    price: "",
    warranty: ""
  });

  const handleUpdate = async () => {
    try {
      const resp = await axios.put(`https://sathya-backend.onrender.com/cars/${car.id}`, car);
      setMsg(resp.data.msg || "Car updated successfully!");
    } catch (e) {
      setMsg("Error: " + e.message);
    }
  };

  return (
    <>
      <h1>Update Car</h1>
      <input type="text" placeholder="Car ID" value={car.id}
        onChange={(e) => setCar({ ...car, id: e.target.value })} /><br />
      <input type="text" placeholder="Car Name" value={car.name}
        onChange={(e) => setCar({ ...car, name: e.target.value })} /><br />
      <input type="text" placeholder="Model" value={car.model}
        onChange={(e) => setCar({ ...car, model: e.target.value })} /><br />
      <input type="number" placeholder="Price" value={car.price}
        onChange={(e) => setCar({ ...car, price: e.target.value })} /><br />
      <input type="text" placeholder="Warranty" value={car.warranty}
        onChange={(e) => setCar({ ...car, warranty: e.target.value })} /><br />

      <button onClick={handleUpdate}>Update</button>
      <p>{msg}</p>
    </>
  );
}

export default UpdateCar;
