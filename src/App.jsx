import React, { useState, useEffect } from 'react';
import Navbar from './components/NaveBar';
import WashForm from './components/WashForm';
import WashList from './components/WatchList';

function App() {
  const [washType, setWashType] = useState('CAR'); // ✅ Default to CAR
  const [entries, setEntries] = useState([]);

  const fetchEntries = async (type) => {
    try {
      const res = await fetch(`http://localhost:8080/api/v1/wash/list?type=${type}`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setEntries(data);
    } catch (error) {
      console.error("Failed to fetch entries:", error);
    }
  };

  useEffect(() => {
    fetchEntries(washType); // ✅ Fetch CAR entries on initial load
  }, [washType]);

  const handleSubmitRefresh = () => {
    fetchEntries(washType); // ✅ Refresh list after POST
  };

  return (
    <div>
      <Navbar setWashType={setWashType} fetchEntries={fetchEntries} />
      <div style={{ display: 'flex', padding: '20px' }}>
        <div style={{ flex: 1 }}>
          <WashForm washType={washType} onSubmit={handleSubmitRefresh} />
        </div>
        <WashList entries={entries} />
      </div>
    </div>
  );
}

export default App;
