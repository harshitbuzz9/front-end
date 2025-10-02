import React, { useState } from 'react';
import '../designes/washForm.css';

const WashForm = ({ washType, onSubmit }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    vehicleName: '',
    colour: '',
    washingPackage: 'washing',
    aadhaarNumber: '',
  });

  const handleChange = ({ target: { name, value } }) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!washType || washType === 'Welcome') {
      alert('Please select a wash type first.');
      return;
    }

    const payload = { ...formData, type: washType };

    try {
      await fetch('http://localhost:8080/api/v1/wash/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      setFormData({
        customerName: '',
        vehicleName: '',
        colour: '',
        washingPackage: 'washing',
        aadhaarNumber: '',
      });

      onSubmit(); // Refresh entries
    } catch (error) {
      console.error('Submission failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{washType !== 'Welcome' ? washType : 'Select Wash Type'}</h2>

      <input
        name="customerName"
        placeholder="Customer Name"
        value={formData.customerName}
        onChange={handleChange}
        required
      />

      <input
        name="vehicleName"
        placeholder="Vehicle Name"
        value={formData.vehicleName}
        onChange={handleChange}
        required
      />

      <input
        name="colour"
        placeholder="Colour"
        value={formData.colour}
        onChange={handleChange}
        required
      />

      <input
        name="aadhaarNumber"
        placeholder="Aadhaar Card Number"
        value={formData.aadhaarNumber}
        onChange={handleChange}
        required
      />

      <select name="washingPackage" value={formData.washingPackage} onChange={handleChange}>
        <option value="washing">Washing</option>
        <option value="washing+polish">Washing + Polish</option>
        <option value="premium">Premium</option>
      </select>

      <button type="submit">Submit</button>
    </form>
  );
};

export default WashForm;
