// 1️⃣ Import React and Component
import React, { Component } from 'react';

// 2️⃣ Define interface for state
interface CounterState {
  count: number; // 'count' should be a number
}

// 3️⃣ Define interface for props (empty here, no props)
interface CounterProps {}

// 4️⃣ Create the class component with state and props types
class Counter extends Component<CounterProps, CounterState> {
  // 5️⃣ Initialize state with type-safe values
  state: CounterState = {
    count: 0,
  };

  // 6️⃣ Method to increment count
  increment = (): void => {
    // 7️⃣ Update the state safely
    this.setState({ count: this.state.count + 1 });
  };

  // 8️⃣ Render method
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// 9️⃣ Export the component
export default Counter;
