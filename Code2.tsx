import React, { Component } from 'react';

// Step 1: Define the state type
type CounterState = {
  count: number;
};

// Step 2: Define the props type (empty here since no props)
type CounterProps = {};

// Step 3: Annotate the class with props and state types
class Counter extends Component<CounterProps, CounterState> {
  // Step 4: Initialize state with type safety
  state: CounterState = {
    count: 0,
  };

  // Step 5: Increment method (TypeScript can infer 'void' return type)
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // Step 6: Render method stays mostly the same
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
