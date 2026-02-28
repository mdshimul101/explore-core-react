import React, { use, useState } from "react";
import Country from "./Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;

  const handleVisited = (country) => {
    setVisitedCountries((prevVisited) => {
      const exists = prevVisited.some((item) => item.cca3 === country.cca3);

      if (exists) {
        // REMOVE country
        return prevVisited.filter((item) => item.cca3 !== country.cca3);
      } else {
        // ADD country
        return [...prevVisited, country];
      }
    });
  };
  return (
    <div>
      <h2>Countries : {countries.length}</h2>
      <h3>Visited Countries: {visitedCountries.length}</h3>
      <div className="text-left">
        <h4>Visited Countries List:</h4>
        <ol>
          {visitedCountries.map((country) => (
            <li key={country.cca3}>{country.name.common}</li>
          ))}
        </ol>
      </div>

      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisited={handleVisited}
          />
        ))}
      </div>
    </div>
  );
};

export default Countries;
