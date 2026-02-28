import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisited }) => {
  const [visited, setVisited] = useState(false);
  const {
    name: { common },
    flags: {
      flags: { svg, alt },
    },
    population: { population },
    area: { area },
  } = country;
  console.log(country);

  const handleClick = () => {
    // Toggle the visited state when the button is clicked
    setVisited((prevVisited) => !prevVisited); // Toggle the visited state when the button is clicked
    handleVisited(country); // Notify the parent component about the visited country
  };

  return (
    <div className={`country ${visited ? "visited-country" : ""}`}>
      <h3>{common}</h3>
      <img width={200} src={svg} alt={alt} />
      <p>Population: {population}</p>
      <p>Area: {area}</p>
      <button onClick={handleClick}>{visited ? "Visited" : "Not Visited"}</button>
    </div>
  );
};

export default Country;
