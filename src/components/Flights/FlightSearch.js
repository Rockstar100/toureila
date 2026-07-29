import React, { useEffect, useState } from 'react';

import { useLocation } from 'react-router-dom';
import axios from 'axios';
import FlightResult from './FlightResult';
import FlightLoader from './FlightLoader';
import { useSelector } from 'react-redux';
import { mockFlights } from '../../mockData';

const FlightSearch = () => {

  const [flightData, setFlightData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingSampleData, setUsingSampleData] = useState(false);
  const location = useLocation();
  const data = location.state;
  const selectedOption = useSelector((state) => state.option.selectedOption);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      if (!process.env.REACT_APP_RAPIDAPI_KEY) {
        setFlightData(mockFlights);
        setUsingSampleData(true);
        setLoading(false);
        return;
      }

      const options = {
        method: "GET",
        url: "https://tripadvisor16.p.rapidapi.com/api/v1/flights/searchFlights",
        params: {
          sourceAirportCode: data.from,
          destinationAirportCode: data.to,
          date: data.departure_date,
          itineraryType: data.type,
          sortOrder: selectedOption,
          numAdults: data.adults,
          numSeniors: data.seniors,
          classOfService: data.class,
          pageNumber: "1",
          currencyCode: "USD",
        },
        headers: {
          'X-RapidAPI-Key': process.env.REACT_APP_RAPIDAPI_KEY,
          'X-RapidAPI-Host': 'tripadvisor16.p.rapidapi.com'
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
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedOption]);

  return (
    <>
      {loading ? (
        <FlightLoader />
      ) : (
        <>
          {usingSampleData && (
            <p className="sample-data-banner">
              Showing sample flight data — set REACT_APP_RAPIDAPI_KEY to see live results.
            </p>
          )}
          <FlightResult flights={flightData} />
        </>
      )}
    </>
  );
}

export default FlightSearch;
