// Step 1: Import React and useState
import React, { useState } from "react";

/*
 Step 2: Define the component normally.
 No props needed here, so no interface required.
*/
function Counter() {

  /*
   Step 3: Type the state.
   We explicitly tell TypeScript that
   count is a number.
  */
  const [count, setCount] = useState<number>(0);

  /*
   Step 4: Type the function (
   This function returns nothing (void).
  */
  const increment = (): void => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}


export default Counter;