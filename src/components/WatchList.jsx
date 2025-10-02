import React from 'react';

function WashList({ entries }) {
  return (
    <div style={{ flex: 1, marginLeft: '50px' }}>
      <h3>Recent Wash Entries</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={thStyle}>Customer Name</th>
            <th style={thStyle}>Vehicle Name</th>
            <th style={thStyle}>Colour</th>
            <th style={thStyle}>Package</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Aadhaar Number</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr key={index}>
              <td style={tdStyle}>{entry.customerName}</td>
              <td style={tdStyle}>{entry.vehicleName}</td>
              <td style={tdStyle}>{entry.colour}</td>
              <td style={tdStyle}>{entry.washingPackage}</td>
              <td style={tdStyle}>{entry.type}</td>
              <td style={tdStyle}>{entry.aadhaarNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = {
  border: '1px solid #ccc',
  padding: '8px',
  backgroundColor: '#f2f2f2',
  textAlign: 'left'
};

const tdStyle = {
  border: '1px solid #ccc',
  padding: '8px'
};

export default WashList;
