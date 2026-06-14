import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [trips, setTrips] = useState(null);
  const [search, setSearch] = useState("");
  const [url, setUrl] = useState(`http://localhost:3001/trips`);
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error("Fail to fetch!");
        }
        const data = await res.json();
        setTrips(data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchTrips();
  }, [url]);
  const handleSearch = (e) => {
    e.preventDefault();
    setUrl(`http://localhost:3001/trips?q=${search}`);
  };
  return (
    <div className="trip-container">
      <div className="title">
        <header className="header">
          <h1 className="main-title">
            Triply: <span className="sub-title">Global Adventures</span>
          </h1>
          <div className="search-container">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#64748b"
              className="search-icon"
            >
              <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
            </svg>

            <form onSubmit={handleSearch}>
              <input
                value={search}
                type="text"
                placeholder="Search international destinations, cities..."
                className="search-input"
                onChange={(e) => setSearch(e.target.value)}
              />
            </form>
          </div>
        </header>
        <main className="grid-container">
          {trips &&
            trips.map((trip) => (
              <div key={trip.id} className="travel-card">
                <img src={trip.image} alt="" className="card-image" />
                <div className="card-content">
                  <p className="card-title">{trip.name}</p>
                  <p className="card-location">{trip.location}</p>
                  <p className="card-desc">{trip.desc}</p>
                </div>
              </div>
            ))}
        </main>
      </div>
    </div>
  );
}

export default App;
