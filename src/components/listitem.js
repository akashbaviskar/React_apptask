import React from "react";

export default function ListItem({ index, style }) {
  return (
    <div
      style={{
        height: 35,
        borderBottom: "1px solid #ccc",
        padding: "5px",
        display: "flex",
        alignItems: "center",
        ...style,
      }}
    >
      Item #{index}
    </div>
  );
}
