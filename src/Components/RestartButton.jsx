import React from "react";

const RestartButton = ({ restartGame }) => (
  <button
    onClick={restartGame}
    style={{
      marginTop: "20px",
      padding: "10px 20px",
      fontSize: "16px",
      cursor: "pointer",
      borderRadius: "8px",
    }}
  >
    Restart Game
  </button>
);

export default RestartButton;
