const BackgroundImg = () => {
  return (
    <div
      className="h-135 bg-cover bg-center "
      style={{
        backgroundImage: "url('/assets/Banner-min.png')",
      }}
    >
      <div className="max-w-xl text-white space-y-5 pl-15 text-left pt-25">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Bid on Unique Items <br />
          from Around the World
        </h1>

        <p className="text-gray-200 text-base md:text-lg">
          Discover rare collectibles, luxury goods, and vintage treasures in our
          carefully curated auctions.
        </p>

        <button className="mt-4 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-md hover:bg-gray-200 transition">
          Explore Auctions
        </button>
      </div>
    </div>
  );
};

export default BackgroundImg;
