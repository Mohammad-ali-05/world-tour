import React, { useState } from 'react';
import "./Country.css";

const Country = ({ country, handelVisitedCountries, handelVisitedFlags}) => {
    const [visited, setVisit] = useState(false)
    const [visitedFlags, setVisitedFlags] = useState(false)
    const visitStatus = () => {
        setVisit(!visited)
        handelVisitedCountries(country, visited)
    }
    const visitedFlagsStatus = () => {
        setVisitedFlags(!visitedFlags)
        handelVisitedFlags(country.flags.flags.png, visitedFlags)
    }
    return (
        <div className={`country-container ${visited && "country-visited"}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Country common name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Continent: {country.continents.continents}</p>
            <p>Area: {country.area.area} {(country.area.area > 200000 && "Big country") || "Small country"}</p>
            <button onClick={visitStatus} className="visited-button">{visited ? "Visited" : "Not visited"}</button>
            <button onClick={visitedFlagsStatus} className={`${visitedFlags && "visited-flags-button"}`}>Added visited flags</button>
        </div>
    );
};

export default Country;