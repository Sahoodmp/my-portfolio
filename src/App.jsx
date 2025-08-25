import React from "react";
import Cards from "../Card";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Our Gallery</h1>
      <Cards />
    </div>
  );
};

export default App;