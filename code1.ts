// 1️⃣ Import React
import React from 'react';

// 2️⃣ Define an interface for the props
interface GreetingProps {
  name: string; // 'name' is required and should be a string
}

// 3️⃣ Annotate the functional component with the props type
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // 4️⃣ Render the greeting message
  return <div>Hello, {name}!</div>;
};

// 5️⃣ Export the component
export default Greeting;
