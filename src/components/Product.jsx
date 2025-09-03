import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {toast} from "react-toastify";
import { remove,add } from "../Redux/Slices/cartslice";
const Product = ({ posts }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const addtocart=()=>{
    dispatch(add(posts));
    toast.success("Item added to cart");
  }
  const removefromcart = () => {
    dispatch(remove(posts.id));
    toast.success("Item removed from the cart");
  }
  return (
    <div className="group flex flex-col items-center justify-between hover:scale-110 transition duration-300 ease-in shadow-xl/20 gap-3 p-4 mt-10 ml-5 rounded-xl">
      <div>
        <p className="text-gray-700 font-semibold text-lg text-left w-40 mt-1 truncate">{posts.title.slice(0,14) + "..."}</p>
      </div>
      <div>
        <p className="w-40 text-gray-400 font-normal text-[10px] text-left">{posts.description.split(" ").slice(0,10).join(" ")+"..."}</p>
      </div>
      <div className="h-[180px]">
        <img className="w-full h-full" src={posts.image} />
      </div>
      <div className="flex justify-between gap-13 w-full mt-5 items-center">
      <div>
        <p className="text-green-600 font-semibold">${posts.price}</p>
      </div>
      {cart.some((p) => p.id == posts.id) ? (
        <button className="text-white bg-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[10px] p-1 px-3 uppercase group-hover:bg-gray-700 group-hover:text-white transition duration-300 ease-in" onClick={removefromcart}>Remove Item</button>
      ) : (
        <button className="text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[10px] p-1 px-3 uppercase group-hover:bg-gray-700 group-hover:text-white transition duration-300 ease-in" onClick={addtocart}>Add to Cart</button>
      )}</div>
    </div>
  );
};

export default Product;
