import React from "react";
import Rooms from "./Rooms";
import "./App.css";
import hotelImage from "./assets/hotel.jpg";

function App() {
  return (
    <div className="app">
      <h1>StayEase Hotel</h1>
      <img 
      src={hotelImage}
      alt="Hotel"
      className="hotel-image"
      />
      <Rooms />
    </div>
  );
}

export default App;
