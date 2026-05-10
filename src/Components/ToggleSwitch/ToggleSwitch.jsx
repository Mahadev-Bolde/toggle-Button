import React, { useState } from "react";
import "./ToggleSwitch.css";

const ToggleSwitch = () => {
  const [btnText, setBtnText] = useState(false);
  return (
    <div
      className="toggle-switch"
      onClick={() => {
        setBtnText(!btnText);
      }}>
      <div className={`switch ${btnText ? "on" : "off"}`}>
        <span className="switch-state">{btnText ? "ON" : "OFF"}</span>
      </div>
    </div>
  );
};

export default ToggleSwitch;
