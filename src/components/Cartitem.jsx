import React from "react";
import { MdDelete } from 'react-icons/md';
import { useDispatch } from "react-redux";
import { remove } from "../Redux/Slices/cartslice";
import { toast } from "react-toastify";
const Cartitem = ({ item, itemindex }) => {
  const dispatch = useDispatch();
  const removefromcart = ()=>{
    dispatch(remove(item.id));
    toast.success("item removed successfully");
  }
  return (
    <div>
      <div className="w-[75%] ml-10 flex justify-between items-center gap-7 mb-10">
        <div className="w-180px h-40">
          <img src={item.image} className="h-40 w-60" alt="image" />
        </div>
        <div className="flex flex-col justify-between h-40">
          <h1 className="text-gray-700 font-semibold text-lg text-left mt-1">{item.title}</h1>
          <p className="text-[14px] text-gray-600">{item.description.split(" ").slice(0,11).join(" ")+"..."}</p>
          <div className="flex justify-between items-center mb-5">
            <p className="text-green-600 font-bold">${item.price}</p>
            <div className="rounded-full p-2 bg-red-200 mr-10 mt-2" onClick={removefromcart}>
              <MdDelete className="text-red-800" />
            </div>
          </div>
        </div>
      </div>
      <div className="w-[75%] h-[1px] bg-green-700 mb-8 ml-10"></div>
    </div>
  );
};
export default Cartitem;