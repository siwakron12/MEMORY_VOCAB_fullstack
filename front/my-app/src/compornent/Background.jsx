import React from "react";
import Squares from "./Squares";

export default function Background() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10">
      <Squares
        speed={0.3}
        squareSize={40}
        direction="up" // up, down, left, right, diagonal
        borderColor="#525250"
        hoverFillColor="#202020"
      />
    </div>
  );
}
