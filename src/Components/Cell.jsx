import React from "react";

const Cell = ({ isPacman, isGhost, isWall, hasDot }) => {
  let bgColor = "#eee";
  if (isWall) bgColor = "#333";
  if (isPacman) bgColor = "yellow";
  if (isGhost) bgColor = "red";

  return (
    <div
      style={{
        
        width: "40px",
        height: "40px",
        border: "1px solid #555",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: bgColor,
        position: "relative",
      }}
    >
      {isPacman && "😋"}
      {!isPacman && isGhost && "👻"}
      {!isPacman && !isGhost && hasDot && !isWall && (
        <div
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: "orange",
            position: "absolute",
          }}
        />
      )}
    </div>
  );
};

export default Cell;
