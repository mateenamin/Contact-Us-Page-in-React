import React from "react";
import style from "./Button.module.css";

const Button = (props, ...rest) => {
  // const {OutlineBtn ,icon ,text} = props   hum ase bhi props pass kr sqty ha props. ni likh gy phir

  return (
    <>
      <button
        {...rest}
        className={props.OutlineBtn ? style.Outline_btn : style.primary_btn}
      >
        {props.icon}
        {props.text}
      </button>
    </>
  );
};

export default Button;
