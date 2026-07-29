import React, { useState, useEffect } from "react";
import Autosuggest from "react-autosuggest";
import styles from "./flight.module.css";
import { useNavigate } from "react-router-dom";
import data from "./cites.json";

export const Hotel = () => {
  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [toSuggestions, setToSuggestions] = useState([]);
  const [type, setType] = useState("ONE_WAY");
  const [departureDate, setDepartureDate] = useState("");
 
   const [fromValue, setFromValue] = useState({
     city: "",
     latitude: "",
     longitude: "",
   });
  const [toValue, setToValue] = useState("");
    const [AirportsData, setAirportsData] = useState([]);
  const navigate = useNavigate();
  const airportsData = data;


  useEffect(() => {
    setAirportsData(data);
  }, []);

  const swapValuehandler = () => {
    let temp = fromValue;
    setFromValue(toValue);
    setToValue(temp);
  };

 const fetchSuggestions = (value) => {
   const inputValue = value ? value.trim().toLowerCase() : "";

   if (!airportsData) {
     return [];
   }

   const filteredSuggestions = airportsData.filter(
     (airport) =>
       airport.city.toLowerCase().includes(inputValue) ||
       airport.state.toLowerCase().includes(inputValue)
   );
   return filteredSuggestions.slice(0, 5);
 };
  const getSuggestionValue = (suggestion) => suggestion.city;

  const renderSuggestion = (suggestion) => (
    <div className="suggestion-item">
      <div className="suggestion-content">
        <span className="suggestion-name">{suggestion.city}</span>
        <span className="suggestion-details">{suggestion.state}</span>
      
      </div>
      <hr className="suggestion-divider" />
    </div>
  );

  const onFromSuggestionsFetchRequested = ({ value }) => {
    setFromSuggestions(fetchSuggestions(value));
   
  };

  const onToSuggestionsFetchRequested = ({ value }) => {
    setToSuggestions(fetchSuggestions(value));
  };

  const onFromSuggestionsClearRequested = () => {
    setFromSuggestions([]);

  };

  const onToSuggestionsClearRequested = () => {
    setToSuggestions([]);
  };

const onFromChange = (event, { newValue }) => {
  setFromValue((prevValue) => ({
    ...prevValue,
    city: newValue, // Update the city name
  }));

  const selectedSuggestion = fromSuggestions.find(
    (suggestion) => suggestion.city === newValue
  );

  if (selectedSuggestion) {
    // Store the latitude and longitude in state
    setFromValue((prevValue) => ({
      ...prevValue,
      latitude: selectedSuggestion.latitude,
      longitude: selectedSuggestion.longitude,
    }));
  }
};




  const onToChange = (event, { newValue }) => {
    setToValue(newValue);
  };

 const fromInputProps = {
   placeholder: "From",
   value: fromValue.city, // Pass the city property of fromValue
   onChange: onFromChange,
 };

const shouldRenderSuggestions = (value) => {
  // Check if the value is a string and has a length greater than 0
  return typeof value === "string" && value.trim().length > 0;
};

  const toInputProps = {
    placeholder: "To",
    value: toValue,
    onChange: onToChange,
  };

  const renderSuggestionsContainer = ({ containerProps, children }) => (
    <div
      {...containerProps}
      className="custom-suggestions-container"
      style={{ width: "100%" }}
    >
      {children}
    </div>
  );

  const handleSubmit = () => {
    const searchData = {
      from: fromValue,
      to: toValue,
      departure_date: departureDate,
    };
    navigate("/Search", { state: searchData });
  };
 
 console.log("From Value:", fromValue);
  return (
    <>
      <div className="homeInputBx" id="flightinputBx">
        <div>
          <div className="homeInputs">
            <input
              name="type"
              type="radio"
              id="inputs"
              value="ONE_WAY"
              onChange={(e) => setType(e.target.value)}
              checked={type === "ONE_WAY"}
            />
            <label htmlFor="inputs">ONE WAY</label>
          </div>
          <div className="homeInputs">
            <input
              name="type"
              type="radio"
              id="inputs2"
              value="ROUND_TRIP"
              onChange={(e) => setType(e.target.value)}
              checked={type === "ROUND_TRIP"}
            />
            <label htmlFor="inputs2">ROUND TRIP</label>
          </div>
        </div>
        <p>Book International and Domestic Flights</p>
      </div>

      <div className="homeMainSearchInput" id="homeMainSearchInputc1">
        <div className="MainSearchinputBx">
          <span>FROM</span>
          <Autosuggest
            suggestions={fromSuggestions}
            onSuggestionsFetchRequested={onFromSuggestionsFetchRequested}
            onSuggestionsClearRequested={onFromSuggestionsClearRequested}
            getSuggestionValue={getSuggestionValue}
            renderSuggestion={renderSuggestion}
            renderSuggestionsContainer={renderSuggestionsContainer}
            inputProps={fromInputProps} // Pass fromInputProps as inputProps
            shouldRenderSuggestions={shouldRenderSuggestions}
            id="from"
          />
          <button onClick={swapValuehandler}>
            <i className="fa fa-exchange"></i>
          </button>
        </div>

        <div className="MainSearchinputBx">
          <span>TO</span>
          <Autosuggest
            suggestions={toSuggestions}
            onSuggestionsFetchRequested={onToSuggestionsFetchRequested}
            onSuggestionsClearRequested={onToSuggestionsClearRequested}
            getSuggestionValue={getSuggestionValue}
            renderSuggestion={renderSuggestion}
            renderSuggestionsContainer={renderSuggestionsContainer}
            inputProps={toInputProps}
            id="fromTo"
          />
        </div>
        <div className="MainSearchinputBx">
          <span>DEPARTURE</span>
          <input
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
          />
        </div>
      </div>
      <div className="Homeoptions" id="Homeoptions">
        <h3>Select Categories:</h3>
        <div className="optionsInputBx">
          <input type="radio" name="fares" />
          <p>General</p>
        </div>
        <div className="optionsInputBx">
          <input type="radio" name="fares" />
          <p>Sleeper</p>
        </div>

        <div className="optionsInputBx">
          <input type="radio" name="fares" />
          <p>AC</p>
        </div>
      </div>

      <div className="homeSearchButtonBx">
        <button onClick={handleSubmit}>SEARCH</button>
      </div>
    </>
  );
};

export default Hotel;
