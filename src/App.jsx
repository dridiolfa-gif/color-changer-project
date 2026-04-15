import { useState } from "react";
import "./App.css";

function App() {
  const [boxColor, setBoxColor] = useState("#3498db");

  const getRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const changeColor = () => {
    setBoxColor(getRandomColor());
  };

  return (
    <>
      <section id="center">
        <h1>Color Box</h1>
        <div className="colorBox" style={{ backgroundColor: boxColor }}></div>
        <button className="changeColorBtn" onClick={changeColor}>
          Change Color
        </button>
      </section>
    </>
  );
}

export default App;
