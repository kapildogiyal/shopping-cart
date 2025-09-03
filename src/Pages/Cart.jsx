import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Cartitem from "../components/Cartitem";
const Cart = () => {
  const { cart } = useSelector((state) => state);
  const [Totalamount, SetTotalamount] = useState(0);
  useEffect(() => {
    SetTotalamount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);
  return (
    <div>
      <div>
        {cart.length > 0 ? (
          <div className="max-w-6xl flex mx-auto p-8">
            <div className="w-[65%]">
              {cart.map((item, index) => {
                return <Cartitem key={item.id} item={item} itemindex={index} />;
              })}
            </div>
            <div className="flex flex-col items-start mt-8 mb-8 gap-80">
              <div className="flex flex-col leading-none gap-1">
                <div className="text-green-700 font-bold tracking-wider text-[16px]">YOUR CART</div>
                <div className="text-green-700 font-bold text-[40px] leading-none mb-3">SUMMARY</div>
                <p>
                  <span className="text-[16px] font-semibold text-green-950">Total items: {cart.length}</span>
                </p>
              </div>
              <div>
                <p className="text-gray-700 font-semibold">Total Amount : <span className="text-black font-bold">${Totalamount}</span></p>
                <button className="bg-green-700 p-2 pl-20 pr-20 rounded-lg mt-4 font-semibold text-white">CheckOut Now</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full flex-col flex justify-center items-center gap-5 mt-60">
            <h2 className="text-2xl">your cart is empty!</h2>
            <Link to={"/"}>
              <button className="rounded-md bg-green-700 p-2 pr-5 pl-5 text-white font-semibold text-[14px]">SHOP NOW</button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
