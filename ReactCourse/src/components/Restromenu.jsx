import Shimmer from "./Shimmer";
import { useRestaurantMenu } from "../utils/useRestaurantMenu";
import { useParams } from "react-router-dom";

const Restromenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);

  if (resInfo === null) return <Shimmer />;

  const { name, cuisines, costForTwo } =
    resInfo?.cards[2]?.card?.card?.info || {};

  const itemCardsMenu =
    resInfo?.cards?.[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards[7]?.card
      ?.card?.categories[1]?.itemCards;

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      
      {/* HEADER CARD */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 mb-6">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
          {name}
        </h1>

        <p className="text-gray-600 mb-2">
          {cuisines?.join(", ")}
        </p>

        <h3 className="text-orange-500 font-semibold">
          Cost for Two: ₹{costForTwo / 100}
        </h3>
      </div>

      {/* MENU TITLE */}
      <div className="max-w-3xl mx-auto mb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          🍽 Menu
        </h2>
      </div>

      {/* MENU LIST */}
      <ul className="max-w-3xl mx-auto space-y-4">
        {itemCardsMenu?.map((item) => {
          const info = item.card.info;
          const price = info.defaultPrice || info.price;

          return (
            <li
              key={info.id}
              className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300"
            >
              
              {/* LEFT */}
              <div>
                <p className="text-gray-800 font-medium">
                  {info.name}
                </p>
              </div>

              {/* RIGHT */}
              <div className="flex items-center gap-4">
                
                <span className="text-orange-500 font-semibold">
                  ₹{price / 100}
                </span>

                <button className="border border-green-500 text-green-600 px-4 py-1 rounded-lg font-semibold hover:bg-green-500 hover:text-white transition">
                  ADD
                </button>

              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Restromenu;
