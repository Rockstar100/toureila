import React, { useEffect, useState, useCallback } from 'react';
import './App.css';
import axios from 'axios';
import FlightResult from './FlightResult';
import SearchForm from './SearchForm';
import mockFlights from './mockFlights';

const DEFAULT_SEARCH = {
  sourceAirportCode: 'BOM',
  destinationAirportCode: 'DEL',
  date: '2026-08-15',
};

function App() {
  const [flightData, setFlightData] = useState([]);
  const [usingSampleData, setUsingSampleData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams, setSearchParams] = useState(DEFAULT_SEARCH);

  const fetchData = useCallback(async (params) => {
    setIsLoading(true);

    if (!process.env.REACT_APP_RAPIDAPI_KEY) {
      setFlightData(mockFlights);
      setUsingSampleData(true);
      setIsLoading(false);
      return;
    }

    const options = {
      method: 'GET',
      url: 'https://tripadvisor16.p.rapidapi.com/api/v1/flights/searchFlights',
      params: {
        sourceAirportCode: params.sourceAirportCode,
        destinationAirportCode: params.destinationAirportCode,
        date: params.date,
        itineraryType: 'ONE_WAY',
        sortOrder: 'PRICE',
        numAdults: '1',
        numSeniors: '0',
        classOfService: 'PREMIUM_ECONOMY',
        pageNumber: '1',
        currencyCode: 'USD',
      },
      headers: {
        'X-RapidAPI-Key': process.env.REACT_APP_RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'tripadvisor16.p.rapidapi.com',
      },
    };

    try {
      const response = await axios.request(options);
      setFlightData(response.data.data.flights);
      setUsingSampleData(false);
    } catch (error) {
      console.error(error);
      setFlightData(mockFlights);
      setUsingSampleData(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(searchParams);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (params) => {
    setSearchParams(params);
    fetchData(params);
  };

  return (
    <>
      <SearchForm onSearch={handleSearch} initialValues={searchParams} />
      {usingSampleData && (
        <p className="sample-data-banner">
          Showing sample flight data — set REACT_APP_RAPIDAPI_KEY to see live results.
        </p>
      )}
      {isLoading ? (
        <p className="loading-message">Searching flights…</p>
      ) : (
        <FlightResult flights={flightData} />
      )}
    </>
  );
}

export default App;
