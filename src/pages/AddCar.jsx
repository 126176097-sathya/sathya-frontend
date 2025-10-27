import React, { useState } from "react";
import axios from "axios";

function AddCar() {
  const [msg, setMsg] = useState(null);
  const [car, setCar] = useState({
    id: "",
    name: "",
    model: "",
    price: "",
    warranty: ""
  });

  const handleAdd = async () => {
    try {
      const resp = await axios.post("https://sathya-backend.onrender.com/cars", car);
      setMsg(resp.data.msg || "Car added successfully!");
    } catch (e) {
      setMsg("Error: " + e.message);
    }
  };

  return (
    <>
      <h1>Add New Car</h1>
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

      <button onClick={handleAdd}>Add Car</button>
      <p>{msg}</p>
    </>
  );
}

export default AddCar;
