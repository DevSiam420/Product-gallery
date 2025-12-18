import React from "react";
import { GiSelfLove } from "react-icons/gi";
const Product = ({ item , AddToCartIte  }) => {
  return (
    <div className="flex items-center justify-between bg-white gap-5 p-4 rounded-lg shadow-md hover:shadow-lg transition">
      {/* Image */}
      <div className="flex items-center gap-4 w-[40%]">
        <img
          className="w-20 h-20 object-cover rounded-md"
          src={item.image}
          alt={item.title}
        />

        <h2 className="text-lg font-semibold text-gray-800">{item.title}</h2>
      </div>

      {/* Price */}
      <div className="text-center w-[20%]">
        <p className="text-sm text-gray-500">Current Bid</p>
        <p className="font-bold text-green-600">${item.currentBidPrice}</p>
      </div>

      {/* Time Left */}
      <div className="text-center w-[20%]">
        <p className="text-sm text-gray-500">Time Left</p>
        <p className="font-medium text-red-500">{item.timeLeft}</p>
      </div>

      {/* Action */}
      <div className="w-[20%] text-center">
        <button onClick={()=>AddToCartIte(item)}><GiSelfLove /></button>
      </div>
    </div>
  );
};

export default Product;
