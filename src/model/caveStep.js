function doCaveStep(cave, birthLimit, deathLimit) {
  if (birthLimit > 7 || birthLimit < 0 || deathLimit > 7 || deathLimit < 0) {
    throw new Error('Limits must be 0 - 7 range');
  }
  const nextStepCave = structuredClone(cave);
  for (let i = 0; i < cave.sizeY; i++) {
    for (let j = 0; j < cave.sizeX; j++) {
      const aliveNeighbors = getAliveNeighbors(cave, j, i);
      if (cave.grid[i][j] === 0) {
        nextStepCave.grid[i][j] = aliveNeighbors >= birthLimit ? 1 : 0;
      } else {
        nextStepCave.grid[i][j] = aliveNeighbors <= deathLimit ? 0 : 1;
      }
    }
  }

  return nextStepCave;
}

function getAliveNeighbors(cave, x, y) {
  let alive = 0;

  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i === 0 && j === 0) {
        continue;
      } else if (i + y < 0 || i + y >= cave.sizeY) {
        alive += 1;
      } else if (j + x < 0 || j + x >= cave.sizeX) {
        alive += 1;
      } else if (cave.grid[y + i][x + j] === 1) alive += 1;
    }
  }
  return alive;
}

export default doCaveStep;
