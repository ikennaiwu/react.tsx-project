import React from 'react';

// Step 1: Define a type for the component props
type GreetingProps = {
  name: string; // 'name' is expected to be a string
};

// Step 2: Annotate the functional component with the props type
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>; // Step 3: JSX remains the same
};

export default Greeting;
