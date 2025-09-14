import React, { useState } from "react";

function LodoBoard() {
  const [moves, setMoves] = useState({
    blue: 0,
    green: 0,
    yellow: 0,
    orange: 0,
    red: 0,
  });
  let style1 = { backgroundColor: "blue" };
  let style2 = { backgroundColor: "green" };
  let style3 = { backgroundColor: "yellow" };
  let style4 = { backgroundColor: "orange" };
  let style5 = { backgroundColor: "red" };
  const handleblue = () => {
    setMoves({ ...moves, blue: moves.blue + 1 });
  };
  const handlegreem = () => {
    setMoves({ ...moves, green: moves.green + 1 });
  };

  const handleyellow = () => {
    setMoves({ ...moves, yellow: moves.yellow + 1 });
  };

  const handleoranage = () => {
    setMoves({ ...moves, orange: moves.orange + 1 });
  };

  const handlered = () => {
    setMoves({ ...moves, red: moves.red + 1 });
  };

  return (
    <div>
      <h1 style={style1}>blue:{moves.blue}</h1>
      <button onClick={handleblue}>blue</button>
      <h1 style={style2}>green:{moves.green}</h1>
      <button onClick={handlegreem}>green</button>

      <h1 style={style3}>yellow:{moves.yellow}</h1>
      <button onClick={handleyellow}>yellow</button>

      <h1 style={style4}>orange:{moves.orange}</h1>
      <button onClick={handleoranage}>orange</button>

      <h1 style={style5}>red:{moves.red}</h1>
      <button onClick={handlered}>red</button>
    </div>
  );
}

export default LodoBoard;
