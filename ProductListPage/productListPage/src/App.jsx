import { useState } from "react";
import Prouct from "./Product";
import "./App.css";
import React from "react";
import "./Product.css";

function App() {
  const [count, setCount] = useState(0);

  const products = [
    {
      id: 1,
      name: "Sample Product",
      price: 29.99,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaPLm4Hj7IG_q1bvEpmcDnCNr17LtSSMKL_w&s",
    },
    {
      id: 2,
      name: "Another Product",
      price: 39.99,
      image:
        "https://rukminim2.flixcart.com/image/480/640/xif0q/dslr-camera/v/7/a/-original-imagt3hdjbhvuyb3.jpeg?q=90",
    },
    {
      id: 3,
      name: "Third Product",
      price: 19.99,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxH4IODmeB22ZwCiIKJ4aI3VFaNoWU8mS0jA&s",
    },
    {
      id: 4,
      name: "Fourth Product",
      price: 49.99,
      image:
        "https://phone-hub.in/cdn/shop/files/iPhone16.pgn_5b290334-3212-46ef-92ad-df43f9558cc5.webp?v=1759734879",
    },
    {
      id: 5,
      name: "Fifth Product",
      price: 59.99,
      image:
        "https://www.lifewire.com/thmb/s0B4T9c6-tjwNej2a59W8XjG9Rc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/iphone-17-pro-d7ae6571d5b147ab8312e83b4d30a5a9.jpg",
    },
  ];

  return (
    <>
    <h1>Product List</h1>
      {products.map((product) => (
        <Prouct key={product.id} product={product} />
      ))}
    </>
  );
}

export default App;
