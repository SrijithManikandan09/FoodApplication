import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import { useOnlineStatus } from "../utils/useOnlineStatus";
import { useState, useEffect } from "react";
import useRestrocard from "../utils/useRestrocard";

const Body = () => {
  const listofrestro = useRestrocard();
  const [filterRestro, setFilterRestro] = useState([]);
  const [searchNext, setSearchNext] = useState("");
  const [isTopRated, setIsTopRated] = useState(false);

  const onlineStatus = useOnlineStatus();

  useEffect(() => {
    setFilterRestro(listofrestro);
  }, [listofrestro]);

  if (!onlineStatus) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-red-50 text-red-600">
        <h1 className="text-3xl font-bold mb-2">🚫 You're Offline</h1>
        <p>Looks like your internet took a break 😌</p>
      </div>
    );
  }

  if (listofrestro.length === 0) return <Shimmer />;

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        
        <button
          className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition"
          onClick={() => {
            if (!isTopRated) {
              const filtered = listofrestro.filter(
                (restro) => restro.avgRating > 4.3
              );
              setFilterRestro(filtered);
              setIsTopRated(true);
            } else {
              setFilterRestro(listofrestro);
              setIsTopRated(false);
            }
          }}
        >
          ⭐ Top Rated
        </button>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search..."
            value={searchNext}
            onChange={(e) => setSearchNext(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg"
          />

          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            onClick={() => {
              const filtered = listofrestro.filter((res) =>
                res.name.toLowerCase().includes(searchNext.toLowerCase())
              );
              setFilterRestro(filtered);
            }}
          >
            🔍 Search
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filterRestro.map((restro) => (
          <Link to={"/Restromenu/" + restro.id} key={restro.id}>
            <RestaurantCard restro={restro} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;