// Step 1: Import React (same as before)
import React from "react";

/*
 Step 2: Define a Type for the component props.
 Here we create an interface that describes
 what props this component expects.
*/
interface GreetingProps {
  name: string; // The name prop must be a string
}

/*
 Step 3: Attach the props type to the component.
 We tell TypeScript that this component
 receives props of type GreetingProps.
*/
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // TypeScript now knows that name is a string

  return <div>Hello, {name}!</div>;
};


export default Greeting;