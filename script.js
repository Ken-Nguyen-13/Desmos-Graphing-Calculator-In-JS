"use strict";

// GRID: 79x79
// TILE: 3x3
// 79*3=237
// Range: -39 to 39

const c = document.getElementById("display");
const ctx = c.getContext("2d");

const gridWidth = 240 - 1; // The grid is a 239x239 square
const quadrantWidth = (gridWidth - 1) / 2; // Quadrant width is 119
const tileWidth = 240 / (gridWidth + 1);

const equation = "(x+3)**2+1.5*y**2+(x+3)*y-5000"; // This always equals 0
// Cool equations!
// Sine wave: "y-Math.sin(x/9)*50"
// Tilted ellipse: "(x+3)**2+1.5*y**2+(x+3)*y-5000"
// Weird Sine Wave: "y+Math.sin(x)*y+x-2"

ctx.fillStyle = "red";
ctx.fillRect(0, 0, gridWidth, gridWidth);
ctx.fillStyle = "black";
ctx.fillRect(1, 1, gridWidth - 2, gridWidth - 2);

ctx.fillStyle = "gray";
ctx.fillRect(quadrantWidth * tileWidth, 0, 1, gridWidth);
ctx.fillRect(0, quadrantWidth * tileWidth, gridWidth, 1);

const positiveOrNegative = function (x, y, eq) {
  // We're trusting the user to give a valid equation
  eq = eq.replaceAll("x", `(${x})`).replaceAll("y", `(${y})`);
  if (eq.includes("/0") || eq.includes("/(0)")) return undefined;
  const evaluate = (eq) => new Function(`return ${eq}`)();
  return evaluate(eq) >= 0;
};

const allCoords = [];
for (let i = quadrantWidth; i >= -quadrantWidth; i--) {
  for (let j = -quadrantWidth; j <= quadrantWidth; j++) {
    allCoords.push([j, i]);
  }
}
const allCoordSigns = allCoords.map((coord) =>
  positiveOrNegative(coord[0], coord[1], equation),
);
const coloredCoords = allCoordSigns
  .map((coord, i) => {
    const adjacentCoords = [];
    if (allCoords[i][0] !== quadrantWidth)
      adjacentCoords.push(allCoordSigns[i + 1]);
    if (allCoords[i][0] !== -quadrantWidth)
      adjacentCoords.push(allCoordSigns[i - 1]);
    // prettier-ignore
    if (allCoords[i][1] !== quadrantWidth) adjacentCoords.push(allCoordSigns[i - gridWidth]);
    // prettier-ignore
    if (allCoords[i][1] !== -quadrantWidth) adjacentCoords.push(allCoordSigns[i + gridWidth]);

    if (
      adjacentCoords.includes(true) &&
      adjacentCoords.includes(false) &&
      allCoordSigns[i] !== undefined
    ) {
      return allCoords[i];
    }
  })
  .filter((coord) => coord !== undefined);

ctx.fillStyle = "white";
coloredCoords.forEach((coord) => {
  const newCoords = [
    (coord[0] + quadrantWidth) * tileWidth,
    (coord[1] * -1 + quadrantWidth) * tileWidth,
  ];
  ctx.fillRect(newCoords[0], newCoords[1], tileWidth, tileWidth);
});
