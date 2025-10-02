import '../designes/nav.css'; // Import the CSS file

function Navbar({ setWashType, fetchEntries }) {
  const handleClick = (type) => {
    setWashType(type);
    fetchEntries(type);
  };

  return (
    <nav className="navbar button-group">
      <button className="wash-button car-wash" onClick={() => handleClick('CAR')}>
        Car Wash
      </button>
      <button className="wash-button scooty-wash" onClick={() => handleClick('BIKE')}>
        Scooty Wash
      </button>
      <button className="wash-button truck-wash" onClick={() => handleClick('TRUCK')}>
        Truck Wash
      </button>
    </nav>
  );
}

export default Navbar;
