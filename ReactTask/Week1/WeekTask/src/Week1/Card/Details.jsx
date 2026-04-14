import { useState } from "react";
import Image from "../assets/img.png";
import Card from "./Card";
import "./Card.css";

function Data() {
  const [data, setdata] = useState([
    {
      image: Image,
      title: "Snickers off-white",
      year: "2024",
      brand: "NIKE",
      price: "$30",
    },
    {
      image: Image,
      title: "Snickers off-white",
      year: "2024",
      brand: "NIKE",
      price: "$30",
    },
    {
      image: Image,
      title: "Snickers off-white",
      year: "2024",
      brand: "NIKE",
      price: "$30",
    },
  ]);

  return (
    <>
      <h1>Name</h1>
      <div className="Boss">
        {data.map((eg, index) => (
          <Card key={index} details={eg} />
        ))}
      </div>
    </>
  );
}

export default Data;
