import React, { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';
import FlightResult from './FlightResult';
import mockFlights from './mockFlights';

function App() {

  const [flightData, setFlightData] = useState([]);
  const [usingSampleData, setUsingSampleData] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!process.env.REACT_APP_RAPIDAPI_KEY) {
        setFlightData(mockFlights);
        setUsingSampleData(true);
        return;
      }

      const options = {
        method: 'GET',
        url: 'https://tripadvisor16.p.rapidapi.com/api/v1/flights/searchFlights',
        params: {
          sourceAirportCode: 'BOM',
          destinationAirportCode: 'DEL',
          date: '2023-07-03',
          itineraryType: 'ONE_WAY',
          sortOrder: 'PRICE',
          numAdults: '1',
          numSeniors: '0',
          classOfService: 'PREMIUM_ECONOMY',
          pageNumber: '1',
          currencyCode: 'USD'
        },
        headers: {
          'X-RapidAPI-Key': process.env.REACT_APP_RAPIDAPI_KEY,
          'X-RapidAPI-Host': 'tripadvisor16.p.rapidapi.com'
        }
      };

      try {
        const response = await axios.request(options);
        setFlightData(response.data.data.flights);
      } catch (error) {
        console.error(error);
        setFlightData(mockFlights);
        setUsingSampleData(true);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      {usingSampleData && (
        <p className="sample-data-banner">
          Showing sample flight data — set REACT_APP_RAPIDAPI_KEY to see live results.
        </p>
      )}
      <FlightResult flights={flightData} />
    </>
  );
}

export default App;
