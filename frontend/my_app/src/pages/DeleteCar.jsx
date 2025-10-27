import React, { useState } from "react";
import axios from "axios";

function DeleteCar() {
  const [msg, setMsg] = useState(null);
  const [id, setId] = useState("");

  const handleDelete = async () => {
    try {
      const resp = await axios.delete(`https://sathya-backend.onrender.com/cars/${id}`);
      setMsg(resp.data.msg || "Car deleted successfully!");
    } catch (e) {
      setMsg("Error: " + e.message);
    }
  };

  return (
    <>
      <h1>Delete Car</h1>
      <input type="text" placeholder="Enter Car ID" value={id}
        onChange={(e) => setId(e.target.value)} /><br />
      <button onClick={handleDelete}>Delete</button>
      <p>{msg}</p>
    </>
  );
}

export default DeleteCar;
