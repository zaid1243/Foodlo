import React, { createContext, useState } from "react";
import { food_items } from "../food";
import { AppContext } from "./CreateContext";

const ContextApi = ({ children }) => {
  const [Cate, setCate] = useState(food_items);
  const [inp, setInp] = useState("");
  const [openCart, setOpenCart] = useState(false);
  const [count, setCount] = useState(0);

  const filterFunc2 = (category) => {
    if (category == "All") {
      setCate(food_items);
      return;
    }
    let items = food_items.filter((item) => item.food_category === category);
    setCate(items);
  };
  const filterFunc = (value) => {
    const items = food_items.filter((i, idx) => {
      return i.food_name.toLowerCase().includes(value);
    });
    setCate(items);
  };
  let data = {
    inp,
    setInp,
    filterFunc,
    Cate,
    setCate,
    filterFunc2,
    openCart,
    setOpenCart,
    count,
    setCount,
  };

  return <AppContext.Provider value={data}>{children}</AppContext.Provider>;
};

export default ContextApi;
