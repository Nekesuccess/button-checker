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
        <button onClick={() => setColor("green")}>Green</button>
        <button onClick={() => setColor("red")}>Red</button>
        <button onClick={() => setColor("brown")}>Brown</button>
        <button onClick={() => setColor("yellow")}>Yellow</button>
        <button onClick={() => setColor("pink")}>Pink</button>
        <button onClick={() => setColor("orange")}>Orange</button>
        <button onClick={() => setColor("blue")}>Blue</button>
        <button onClick={() => setColor("lightblue")}>Light Blue</button>
        <button onClick={() => setColor("purple")}>Purple</button>
        <button onClick={() => setColor("grey")}>Grey</button>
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
