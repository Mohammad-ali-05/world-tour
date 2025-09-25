import './App.css'
import Countries from './Components/Countries/Countries'

const countriesPromise = fetch("https://openapi.programming-hero.com/api/all").then(res => res.json());

function App() {
  return (
    <>
      <h1>World tour...</h1>
      <Countries countriesPromise={countriesPromise}></Countries>
    </>
  );
}

export default App
