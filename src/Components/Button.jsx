import "./ButtonStyle.css";
import { useState } from "react";
const Button = () => {
  const [color, setColor] = useState("");
  setTimeout(() => {
    setColor("");
  }, 10000);
  return (
    <>
      <div className="container">
        <button
          style={{ backgroundColor: "green", border: "none", color: "white" }}
          onClick={() => setColor("green")}
        >
          Green
        </button>
        <button
          style={{ backgroundColor: "red", border: "none", color: "white" }}
          onClick={() => setColor("red")}
        >
          Red
        </button>
        <button
          style={{ backgroundColor: "brown", border: "none", color: "white" }}
          onClick={() => setColor("brown")}
        >
          Brown
        </button>
        <button
          style={{ backgroundColor: "yellow", border: "none", color: "white" }}
          onClick={() => setColor("yellow")}
        >
          Yellow
        </button>
        <button
          style={{ backgroundColor: "pink", border: "none", color: "white" }}
          onClick={() => setColor("pink")}
        >
          Pink
        </button>
        <button
          style={{ backgroundColor: "orange", border: "none", color: "white" }}
          onClick={() => setColor("orange")}
        >
          Orange
        </button>
        <button
          style={{ backgroundColor: "blue", border: "none", color: "white" }}
          onClick={() => setColor("blue")}
        >
          Blue
        </button>
        <button
          style={{
            backgroundColor: "lightBlue",
            border: "none",
            color: "white",
          }}
          onClick={() => setColor("lightblue")}
        >
          Light Blue
        </button>
        <button
          style={{ backgroundColor: "purple", border: "none", color: "white" }}
          onClick={() => setColor("purple")}
        >
          Purple
        </button>
        <button
          style={{ backgroundColor: "grey", border: "none", color: "white" }}
          onClick={() => setColor("grey")}
        >
          Grey
        </button>
      </div>

      {color && (
        <div
          className="Box"
          style={{ backgroundColor: color, display: "block" }}
        ></div>
      )}
    </>
  );
};
export default Button;
