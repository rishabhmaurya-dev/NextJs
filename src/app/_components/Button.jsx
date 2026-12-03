import React from "react";

const Button = () => {
  return (
    <div onClick={() => console.log("hello")}>
      <button>Click me</button>
    </div>
  );
};

export default Button;
