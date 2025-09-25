import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css"

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries
    const [visitedCountries, setVisitedCountries] = useState([])
    const [totalFlags, setTotalFlags] = useState([])
    const handelVisitedCountries = (country, visited) => {
        if (!visited) {
            if (!visitedCountries.includes(country)) {
                setVisitedCountries([...visitedCountries, country])
            } 
        } 
        if (visited) {
            const countryIndex = visitedCountries.indexOf(country)
            const visitedCountryRemove = [...visitedCountries]
            visitedCountryRemove.splice(countryIndex, 1)
            setVisitedCountries(visitedCountryRemove)
        }
    }
    const handelVisitedFlags = (countryFlag, visitedFlags) => {
        if (!visitedFlags) {
            if (!totalFlags.includes(countryFlag)) {
                setTotalFlags([...totalFlags, countryFlag])
            }
        }
        if (visitedFlags) {
            const flagIndex = totalFlags.indexOf(countryFlag)
            const newTotalFlag = [...totalFlags]
            newTotalFlag.splice(flagIndex, 1)
            setTotalFlags(newTotalFlag)
        }
    }
   
    return (
        <div>
            <h2>Countries are here: {countries.length}</h2>
            <h2>Country visited: {visitedCountries.length}</h2>
            <h2>Total flags visited: {totalFlags.length}</h2>
            <ol>
                {
                    visitedCountries.map((country, index) => <li key={index}>{country.name.common}</li>)
                }
            </ol>
            <div>
                {
                    totalFlags.map((flags, index)=> <img key={index} className="flags" src={flags} />)
                }
            </div>
            <div className="countries-container" >
                {
                    countries.map((country, index) => <Country
                        key={index}
                        country={country}
                        handelVisitedCountries={handelVisitedCountries}
                        handelVisitedFlags={handelVisitedFlags}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;