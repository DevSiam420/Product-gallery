import { useEffect, useState } from "react";
import Product from "./Product";
const Main = () => {
  const [productData, setProductData] = useState([]);

  useEffect(() => {
    fetch("/Product.json")
      .then((res) => res.json())
      .then((data) => setProductData(data));
  }, []);

  //   -- Add to cart --

  const [cart, setCart] = useState([]);
  const AddToCartIte = (item) => {
    console.log(item);

    setCart([...cart, item]);
  };

  return (
    <div className="bg-[#EBF0F5] p-10">
      <div className="mx-16 my-10">
        <h2 className="font-bold text-2xl">Explore Auctions</h2>
        <p className="text-gray-600">Discover and bid on extraordinary items</p>
      </div>

      {/* Main Content */}
      <div className="flex gap-10 mx-16 my-10">
        {/* Left */}
        <div className="w-[70%] min-h-300px border rounded p-4 space-y-4">
          {productData.map((item) => (
            <Product
              key={item.id}
              AddToCartIte={AddToCartIte}
              item={item}
            ></Product>
          ))}
        </div>

        {/* Right */}
        <div className="w-[30%] min-h-300px border rounded p-4">
          <h3 className="mb-3 text-2xl text-white font-bold text-center bg-amber-500 p-3 rounded-md">
            {" "}
            Total cart :{cart.length}
          </h3>
          {cart.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-4 mb-3 bg-gray-50 p-3 rounded-lg border"
            >
              {/* Image */}
              <img
                className="w-16 h-16 object-cover rounded-lg border"
                src={product.image}
                alt={product.title}
              />

              {/* Info */}
              <div className="flex-1">
                <h4 className="text-sm font-semibold">{product.title}</h4>
                <p className="text-xs text-gray-500">
                  ${product.currentBidPrice}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Main;
