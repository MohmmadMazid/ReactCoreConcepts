import React, { Component } from "react";

class FirstClassBasedComponent extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }

  handleIncrement() {
    this.setState({
      count: this.state.count + 1,
    });
  }

  handleUsingPreviousState() {
    this.setState((prevState) => {
      return {
        count: prevState.count + 10,
      };
    });
  }
  render() {
    return (
      <div className="classCompo">
        <div>
          <h1>This is My first class based component</h1>
          <h2>User Name is ={this.props.name} </h2>
          <h2>User email id is ={this.props.email} </h2>
          <h1>My count value is ={this.state.count} </h1>
        </div>
        <button onClick={() => this.handleIncrement()}>inc++</button>
        <button onClick={() => this.handleUsingPreviousState()}>inc10</button>
      </div>
    );
  }
}

export default FirstClassBasedComponent;
