/*import React, {useState} from "react"; 

const quotes = [
  "You can totally do this.",
  "Impossible is for the unwilling. ",
  "I can and I will.",
  "No pressure, no diamonds.",
  "Good things happen to those who hustle.",
  "No guts, no story."
];

function App(){
  const[quote,setQuote] = useState("Click the button to get motivated");
  const getRandomQuote = () => {
    const randomIndex = 
  Math.floor(Math.random()*quotes.length);
    setQuote(quotes[randomIndex]);
 };

 return(
  <div style={{textAlign:"center",marginTop:'100px'}}>
    <h1>Daily Motivation</h1>
    <p style={{fontSize:'20px'}}>{quote}</p>
    <button onClick={getRandomQuote}>Inspire Me</button>
  </div>
 );
}  

export default App;*/




/*import React, {useState, useEffect} from "react";

function Counter(){
    const [count, setCount] = useState(0);

    useEffect(() =>{
        console.log("useEffect called");
    },[]);

    return(
        <div>
            <h1>Counter</h1>
            <p>Counter is :</p>
            <button onClick={() => setCount(count+1)}>Click Me</button>
        </div>
    );
}

export default Counter;*/



/*import React,{useState,useCallback} from "react";

function Counter(){
  const[count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev+1);
  },[]);//function will not change on re-render

   return(
    <div>
      <h1>Count:{count}</h1>
      <button onClick={increment}>increment</button>
    </div>
   );
}
export default Counter*/


/*import React , {useState , useMemo } from "react";

function App(){
  const [count , setCount] = useState(0);
  const [text , setText] = useState("");
 


   const doubleCount = useMemo(() => {
    console.log("Calculating...");
     return count * 2;
   }, [count]);  //only run when count changes

   return(
    <div>
      <h1>Count: {count}</h1>
      <h2>Double Count: {doubleCount} </h2>
      <button onClick={() => setCount(count+1)}>Increment</button>

      <input 
       type="text"
       placeholder="type here ..."
       value={text}
       onChange={(e) => setText(e.target.value)}
       />
    </div>
   );
}

export default App*/


/*import React, {useState} from "react";

export default function App(){
  const [count , setCount] = useState(0);
  const [text , setText] = useState("");
 
  console.log("Calculating...");
   
  for (let i = 0; i<10000000 ;i++){}
  const doubleCount = count * 2;

  return(
    <div>
      <input  value={text} onChange={(e) => setText(e.target.value)} placeholder="type something...."/>
      <h1>{count}</h1>
      <h2>Double {doubleCount}</h2>
      <button onClick={() => setCount (count + 1)}>Increment</button>
    </div>
  )
  
}
*/

/*import {useState, useRef } from "react";

function App(){
  const [count , setCount] = useState(0);
  const renders = useRef(0)

    renders.current += 1;

  return (
    <div>
      <p>Count: {count}</p>
      <p>Renders: {renders.current}</p>
      <button onClick={() => setCount(count + 1)}>Inc</button>
    </div>
  );
}
export default App*/



/*import React, {createContext,useContext} from "react";

const ThemeContext = createContext("dark");

function Child(){
  const theme = useContext(ThemeContext);
  return <h1>Theme is {theme}</h1>;
}
 
export default function App(){
  return(
    <Child/>
  )
}*/


import React, {useReducer} from "react";

function reducer(state , action){
  if (action.type === "increment"){
    return state + 1;
  }
  if (action.type === "decrement"){
    return state - 1;
  }
  return state ;
}

export default function App(){
  const [count , dispatch] = useReducer(reducer,0);     //use reducer is like a more organized useState for complex logic
   return(
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch({type:"increment"})}>+</button>
      <button onClick={() => dispatch({type:"decrement"})}>-</button>
    </div>
   );
}