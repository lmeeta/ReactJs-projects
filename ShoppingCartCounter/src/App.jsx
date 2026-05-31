import { useEffect, useState } from "react";
import "./App.css";
import mangoImg from "/mango.jpeg";
import orange from "/onrange.webp";
import avocado from "/avocado.jpg";
import cherry from "/cherry.jpg";
import pineapple from "/pineapple.avif";
import pomogranate from "/pomogranate.webp";
import strawBerry from "/Strawberry.jpeg";

function App() {
  const [cartData, setCartData] = useState([]);

  const fruitsProduct = [
    { name: "Mango", fruitimg: mangoImg, price: "45 Rs /piece" },
    { name: "Orange", fruitimg: orange, price: "20 Rs /piece" },
    { name: "Avocado", fruitimg: avocado, price: "100 Rs /piece" },
    { name: "Cherry", fruitimg: cherry, price: "30 Rs /piece" },
    { name: "StrawBerry", fruitimg: strawBerry, price: "20 Rs /piece" },
    { name: "Pomogranate", fruitimg: pomogranate, price: "80 Rs /piece" },
    { name: "Pineapple", fruitimg: pineapple, price: "60 Rs /piece" },
  ];

  const handleCart = (fruit) => {
    setCartData((prev) => [...prev, fruit]);
  };

  const handleTotal = () => {
    console.log(cartData);
  };

  return (
    <>
      <h1 className="heading">Fruit Shopping Cart Counter</h1>

      <button className="btn btn-primary goCart" onClick={handleTotal}>
        Go to Cart
      </button>
      <br />

      {fruitsProduct.map((fruit, index) => {
        return (
          <div className="shoppingCart" key={index}>
            <div
              className="card"
              style={{ width: "12rem", margin: "2rem", alignItems: "center" }}
            >
              <img
                src={fruit.fruitimg}
                className="card-img-top imgSize"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">{fruit.name}</h5>
                <p>{fruit.price}</p>

                <button
                  className="btn btn-primary"
                  onClick={() => handleCart(fruit)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default App;
