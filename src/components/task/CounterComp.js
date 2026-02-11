import React, { Component } from 'react';

class CounterComp extends Component {
  constructor(props) {
    super(props);
  
    this.state = {
      count: 81
    };
  }

  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  handleDecrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  handleReset = () => {
    this.setState({ count: 81 });
  };

  render() {
    return (
      <div style={{ padding: '20px', border: '1px solid black', margin: '10px' }}>
        <h2>Task:3  Class Component Counter</h2>
        <p><strong>Current Count: {this.state.count}</strong></p>
        
        <button onClick={this.handleIncrement}>Increment</button>
        <button onClick={this.handleDecrement}>Decrement</button>
        <button onClick={this.handleReset}>Reset to 81</button>
      </div>
    );
  }
}

export default CounterComp;
