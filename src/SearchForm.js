import React, { useState } from 'react';
import './SearchForm.css';

function SearchForm({ onSearch, initialValues }) {
  const [source, setSource] = useState(initialValues.sourceAirportCode);
  const [destination, setDestination] = useState(initialValues.destinationAirportCode);
  const [date, setDate] = useState(initialValues.date);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ sourceAirportCode: source.toUpperCase(), destinationAirportCode: destination.toUpperCase(), date });
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-form__field">
        <label htmlFor="source">From</label>
        <input
          id="source"
          type="text"
          maxLength={3}
          placeholder="BOM"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          required
        />
      </div>
      <div className="search-form__field">
        <label htmlFor="destination">To</label>
        <input
          id="destination"
          type="text"
          maxLength={3}
          placeholder="DEL"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        />
      </div>
      <div className="search-form__field">
        <label htmlFor="date">Departure date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="search-form__submit">
        Search flights
      </button>
    </form>
  );
}

export default SearchForm;
