import React, { useContext, useEffect, useState } from "react";
import Nav from "../Components/Nav";
import categories from "../Category";
import CategoryCard from "../Components/CategoryCard";
import { food_items } from "../food";
import FoodCard from "../Components/FoodCard";
// import { AppContext } from "../Context/ContextApi";
import { AppContext } from "../Context/CreateContext";
import { RxCross1 } from "react-icons/rx";
import CartCard from "../Components/CartCard";
import { useSelector } from "react-redux";

const Home = () => {
  const {
    filterFunc2,
    Cate,
    setCate,
    inp,
    openCart,
    setOpenCart,
    count,
    setCount,
  } = useContext(AppContext);
  const items = useSelector((state) => state.cart);
  // console.log(items);
  const [bill, setBill] = useState(0);
  let tax = 2.456;
  let deliveryCharges = 20;
  useEffect(() => {
    const BillCalculation = () => {
      let total = items.reduce((acu, cur) => acu + cur.price * cur.qty, 0);
      total += tax + deliveryCharges;
      setBill(total);
    };
    BillCalculation();
  }, [items]);
  useEffect(() => {
    if (openCart) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [openCart]);
  return (
    <div className="max-w-[90%] mx-auto pb-10">
      <Nav cate={Cate} setCate={setCate} />
      {!inp && (
        <div className="w-[100%] mt-1 md:mt-5 flex  overflow-x-auto justify-start md:justify-center whitespace-nowrap md:flex-wrap scroll-auto gap-1 md:gap-8 items-center">
          {categories.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                filterFunc2(item.name);
              }}
            >
              <CategoryCard id={item.id} category={item} />
            </div>
          ))}
        </div>
      )}
      <h1 className="font-bold text-xl text-center mb-1 mt-4">All Products</h1>
      <div className="w-[100%] -mt-2  md:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-items-center -gap-8 md:gap-10 ">
        {Cate.map((item, idx) => {
          return (
            <FoodCard
              id={item.id}
              key={item.id}
              image={item.food_image}
              price={item.price}
              name={item.food_name}
              type={item.food_type}
            />
          );
        })}
      </div>
      <div
        onClick={() => setOpenCart(false)}
        className={`${
          openCart ? "fixed" : "none"
        } w-full h-full bg-black/30  top-0 left-0 transition-all`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`${
            openCart ? "right-0" : "-right-190"
          } fixed top-0 w-full md:w-[50vw] lg:w-[40vw] scroll-auto  h-full overflow-y-auto select-none bg-white shadow-md p-5 md:p-8 transition-all`}
        >
          <div className=" w-full  flex items-center justify-between border-b pb-1">
            <header className="text-xl md:text-3xl font-semibold ">
              Ordered Items{" "}
              <span className="text-[8px] md:text-xs ">
                Bill Will be Available at End
              </span>
            </header>

            <RxCross1
              onClick={() => setOpenCart(false)}
              size={30}
              className="hover:rotate-90 transition-all"
            />
          </div>
          <div>
            {items.map((inp, idx) => {
              if (inp.qty < 1) {
                return null;
              }
              return (
                <CartCard
                  key={idx}
                  image={inp.image}
                  price={inp.price}
                  type={inp.type}
                  name={inp.name}
                  qty={inp.qty}
                  id={inp.id}
                  func={inp.func}
                />
              );
            })}
          </div>
          <div className="mt-5  bg-white w-full">
            <div className="w-full rounded-md overflow-hidden min-h-30 bg-white border  p-1 bottom-0 ">
              <h3 className="font-semibold text-sm">Bill</h3>
              <hr />

              <div className="flex items-center py-1  justify-between text-xl font-semibold">
                <span>Texes</span>
                {tax}
              </div>
              <div className="flex items-center  justify-between text-xl font-semibold">
                <span>Delivery Charges</span>
                {deliveryCharges}
              </div>
              <hr className="mt-1" />
              <div className="flex items-center py-2 justify-between text-2xl font-semibold">
                <p>Total</p>
                <p>Rs {bill}/-</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
