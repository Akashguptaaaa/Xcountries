import { useState, useEffect } from 'react';
import './CountriesList.css';

interface Country {
  name: string;
  flag: string;
  abbr: string;
}

export function CountriesList() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://xcountries-backend.labs.crio.do/all');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setCountries(data);  // Update state with fetched countries
        setLoading(false);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(`Error fetching data: ${errorMessage}`);
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  if (loading) {
    return <div className="loading">Loading countries...</div>;
  }

  return (
    <div className="countries-container">
      <h1>Countries of the World</h1>
      <div className="countries-grid">
        {countries.map((country) => (
          <div key={country.abbr} className="country-card">
            <img 
              src={country.flag} 
              alt={`Flag of ${country.name}`}
              className="country-flag"
            />
            <p className="country-name">{country.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
