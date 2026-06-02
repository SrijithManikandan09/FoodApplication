import { useEffect, useState } from "react";
import { CDN } from "./constants";

const useRestrocard = () => {
  const [listofrestro, setListofrestro] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:3000");
      const json = await res.json();

      const cards = json?.data?.cards;

      const restaurantData = cards?.find(
        (item) =>
          item?.card?.card?.gridElements?.infoWithStyle?.restaurants
      )?.card?.card?.gridElements?.infoWithStyle?.restaurants;

      const formatted = (restaurantData || []).map((item) => ({
        id: item.info.id,
        name: item.info.name,
        locality: item.info.locality,
        avgRating: item.info.avgRating,
        slaString: item.info.sla?.slaString,
        image: CDN + item.info.cloudinaryImageId,
        promoted: item.info.promoted
      }));
      setListofrestro(formatted);
    } catch (error) {
      console.error(error);
    }
  };

  return listofrestro;
};

export default useRestrocard;