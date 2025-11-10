// RNG logic function
function useRNG(n, j = 0) {
  let RNG = Math.floor(Math.random() * n);
  return RNG + j;
}

// Main array (8x8) and fill the array
let grid = Array.from({ length: 8 }, () => Array(8).fill("."));

// use RNG function to determine the position of the rook and the king
//for the rook
let rR = useRNG(8);
let rC = useRNG(8);
grid[rR][rC] = "R";

//for the king

let kR = useRNG(8);
let kC = useRNG(8);

while (kR == rR && kC == rC) {
  kR = useRNG(8);
  kC = useRNG(8);
}

grid[kR][kC] = "K";

// Initialize checkmate variable
let skak = false;

// Main logic (check if the rook can capture the king){row first, then column below}
if (rR === kR) {
  skak = grid[rR]
    .slice(Math.min(rC, kC) + 1, Math.max(rC, kC))
    .every((cell) => cell === ".");
}

// if in the same column as the king
if (rC === kC) {
  skak = grid
    .slice(Math.min(rR, kR) + 1, Math.max(rR, kR))
    .every((row) => row[rC] === ".");
}

//output result for checkmate or safe
console.log(skak ? "SKAK!" : "AMAN!");

// Output grid
grid.forEach((item) => console.log(" | " + item.join(" | ") + " | "));
