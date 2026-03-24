import React from "react";
import '../index.css';

const items = Array.from({ length: 10000 }, (_, index) => `Item ${index + 1}`);

const NormalList = () => {
  return (
    <div className="nrmlList">
      {items.map((item, index) => (
        <div key={index} className="itemList">{item}</div>
      ))}
    </div>
  );
};

export default NormalList;
