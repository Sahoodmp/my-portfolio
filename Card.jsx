import React from "react";

const Card = ({ title, image, description }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 w-80 hover:shadow-xl transition-shadow duration-300">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-xl mb-4"
      />
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Cards = () => {
  const cardData = [
    {
      title: "Beautiful Mountains",
      image: "https://tse2.mm.bing.net/th/id/OIP.t57OzeATZKjBDDrzXqbc5gHaE7?pid=Api&P=0&h=180",
      description: "Explore the serene beauty of towering peaks and lush valleys."
    },
    {
      title: "Sunny Beach",
      image: "https://tse4.mm.bing.net/th/id/OIP.iM5v2LqxbonT3w1USmKPVgHaHa?pid=Api&P=0&h=180",
      description: "Relax by the crystal-clear waters and golden sandy shores."
    },
    {
      title: "City Lights",
      image: "https://tse3.mm.bing.net/th/id/OIP._7PixEFrD_qX95p_KeUr3wHaE8?pid=Api&P=0&h=180",
      description: "Discover the vibrant nightlife and dazzling skyscrapers."
    }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {cardData.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          image={card.image}
          description={card.description}
        />
      ))}
    </div>
  );
};

export default Cards;