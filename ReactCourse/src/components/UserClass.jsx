import React from "react";
import About from "./About";
class UserClass extends React.Component {
  constructor(props) {
    super(props);
    console.log(this.props.name);
  }
  render() {
    const { name } = this.props;
    return (
      <div>
        <h2>Name : {name}</h2>
        <h3>Location: Bangalore</h3>
        <h4>Contact : @SrijithManikandan</h4>
      </div>
    );
  }
}
export default UserClass;
