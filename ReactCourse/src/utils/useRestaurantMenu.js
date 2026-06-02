import { useEffect, useState } from "react";
import { MenuAPI } from "../utils/constants";

export const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      const data = await fetch(`${MenuAPI}${resId}`);
      const json = await data.json();
      setResInfo(json.data);
    };

    fetchMenu();
  }, [resId]);

  return resInfo;
};