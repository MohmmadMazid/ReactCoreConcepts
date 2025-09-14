import React, { useEffect, useState } from "react";

const UseEffect = () => {
  const url = "https://icanhazdadjoke.com/slack";
  const [joke, setJoke] = useState({ fallback: "", text: "" });

  async function changeJoke() {
    let response = await fetch(url);
    let data = await response.json();
    console.log(data.attachments[0].fallback);
    console.log(data.attachments[0].text);

    setJoke((prev) => {
      return {
        ...prev,
        fallback: data.attachments[0].fallback,
        text: data.attachments[0].text,
      };
    });
  }

  useEffect(() => {
    async function jokeData() {
      let response = await fetch(url);
      let data = await response.json();
      console.log(data.attachments[0].fallback);
      console.log(data.attachments[0].text);

      // setJoke((prev) => {
      //   return {
      //     ...prev,
      //     fallback: data.attachments[0].fallback,
      //     text: data.attachments[0].text,
      //   };
      // });
      setJoke({
        fallback: data.attachments[0].fallback,
        text: data.attachments[0].text,
      });
    }
    jokeData();
  }, []);
  return (
    <div>
      <div>
        <h1>Jokes Data Is Here</h1>
      </div>
      <div>
        <ul>
          {<li>{joke.fallback} </li>}
          {<li>{joke.text} </li>}
        </ul>
      </div>
      <button onClick={changeJoke}>click me to change Joke</button>
    </div>
  );
};

export default UseEffect;

// import React, { useState } from "react";
// import { useEffect } from "react";

// function UseEffect() {
//   const url = "https://hindi-jokes-api.onrender.com";
//   const [data, setData] = useState("");
//   const [count, setCount] = useState(0);

//   const handleCount = function () {
//     setCount((prevCount) => {
//       return prevCount + 1;
//     });
//   };
//   useEffect(() => {
//     async function fetchData() {
//       //   const response = await fetch(url);
//       //   const joke = await response.json();
//       //   setData(joke);
//       //   console.log(joke);
//       setTimeout(() => {
//         setCount(() => {
//           return count + 1;
//         });
//       }, 1000);
//     }
//     fetchData();
//   });

//   return (
//     <>
//       <h1>Use Effect use state</h1>
//       {/* <div>{data.setup}</div> */}
//       {/* <div>{data.punchline}</div> */}
//       <div>
//         <h1>{count}</h1>
//       </div>
//       <button onClick={handleCount}>click me</button>
//     </>
//   );
// }

// export default UseEffect;
