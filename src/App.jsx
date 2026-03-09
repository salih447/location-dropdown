import { useState } from "react";
import { dataLocations } from "./data";
import "./App.css";

function App() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const countries = Object.keys(dataLocations);
  const states = selectedCountry
    ? Object.keys(dataLocations[selectedCountry])
    : [];
  const cities =
    selectedState && selectedCountry
      ? dataLocations[selectedCountry][selectedState]
      : [];

  const handleCountryChange = (e) => {
    const country = e.target.value;
    setSelectedCountry(country);
    setSelectedState(null);
    setSelectedCity(null);
  };

  const handleStateChange = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setSelectedCity(null);
  };
  const handleCityChange = (e) => {
    const city = e.target.value;
    setSelectedCity(city);
  };

  return (
    <div className="container">
      <div className="dropdown">
        <label htmlFor="country">Country</label>
        <select
          id="country"
          value={selectedCountry}
          onChange={handleCountryChange}
        >
          <option value="">Select Country</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>
      <div className="dropdown">
        <label htmlFor="state">State</label>
        <select
          id="state"
          value={selectedState}
          onChange={handleStateChange}
          disabled={!selectedCountry}
        >
          <option value="">Select State</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>
      <div className="dropdown">
        <label htmlFor="city">City</label>
        <select
          id="city"
          value={selectedCity}
          onChange={handleCityChange}
          disabled={!selectedState}
        >
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="selected-location">
        <p>
          Selected Country: {selectedCountry}
          <br />
          Selected State: {selectedState}
          <br />
          Selected City: {selectedCity}
        </p>
      </div>
    </div>
  );
}

export default App;
