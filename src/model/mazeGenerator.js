import {WALL, OPEN, WALL_CHANCE} from './constants.js';

function initiateMazeWalls(maze) {
  maze.rightWall = new Array(maze.sizeY)
      .fill(null)
      .map(() => new Array(maze.sizeX).fill(WALL));
  maze.bottomWall = new Array(maze.sizeY)
      .fill(null)
      .map(() => new Array(maze.sizeX).fill(WALL));
}

function unionSets(sets, leftId, rightId) {
  for (let j = 0; j < sets.length; j++) {
    if (sets[j] == rightId) sets[j] = leftId;
  }
}

function addRightWall(maze, sets, rowIndex) {
  for (let i = 0; i < maze.sizeX - 1; i++) {
    if (sets[i] === sets[i + 1]) {
      continue;
    } else {
      maze.rightWall[rowIndex][i] = Number(Math.random() < WALL_CHANCE);
      if (maze.rightWall[rowIndex][i] === 0) {
        unionSets(sets, sets[i], sets[i + 1]);
      }
    }
  }
}

function addBottomWall(maze, sets, rowIndex) {
  const currentSets = {};
  for (let i = 0; i < maze.sizeX; i++) {
    currentSets[sets[i]] = currentSets[sets[i]] || [];
    currentSets[sets[i]].push(i);
  }

  for (const setID in currentSets) {
    if (!Object.prototype.hasOwnProperty.call(currentSets, setID)) continue;

    const currentSet = currentSets[setID];
    const randomIndex = Math.floor(Math.random() * currentSet.length);
    const guaranteedDoor = currentSet[randomIndex];
    maze.bottomWall[rowIndex][guaranteedDoor] = 0;

    for (const col of currentSet) {
      if (col == guaranteedDoor) continue;
      maze.bottomWall[rowIndex][col] =
        Math.random() < WALL_CHANCE ? OPEN : WALL;
    }
  }
}

function assignSets(
    rowIndex,
    width,
    prevRowSets,
    prevBottomWallRow,
    nextSetId,
) {
  const newSets = new Array(width).fill(0);

  if (rowIndex == 0) {
    for (let i = 0; i < width; i++) {
      newSets[i] = nextSetId;
      nextSetId += 1;
    }
    return {sets: newSets, nextId: nextSetId};
  } else {
    for (let i = 0; i < width; i++) {
      if (prevBottomWallRow[i] == OPEN) {
        newSets[i] = prevRowSets[i];
      } else {
        newSets[i] = nextSetId;
        nextSetId += 1;
      }
    }
    return {sets: newSets, nextId: nextSetId};
  }
}

function addLastLine(maze, sets, nextSetId) {
  for (let i = 0; i < maze.sizeX; i++) {
    if (maze.bottomWall[maze.sizeY - 2][i] === WALL) {
      sets[i] = nextSetId;
      nextSetId++;
    }
  }
  for (let i = 0; i < maze.sizeX - 1; i++) {
    if (sets[i] != sets[i + 1]) {
      maze.rightWall[maze.sizeY - 1][i] = 0;
      unionSets(sets, sets[i], sets[i + 1]);
    }
  }
}

function getRandomMaze(sizeX, sizeY) {
  if (!Number.isInteger(sizeX) || !Number.isInteger(sizeY)) {
    throw new Error('sizes must be integers');
  }
  if (sizeX < 1 || sizeY < 1) {
    throw new Error('sizes must be more than 1');
  }

  const result = {
    sizeX: sizeX,
    sizeY: sizeY,
    rightWall: [],
    bottomWall: [],
  };

  initiateMazeWalls(result);

  if (sizeY === 1) {
    for (let i = 0; i < result.sizeX - 1; i++) result.rightWall[0][i] = 0;
    return result;
  }

  let nextSetId = 0;
  let prevRowSets = null;
  let prevBottomWallRow = null;

  for (let i = 0; i < sizeY - 1; i++) {
    const sets = assignSets(
        i,
        sizeX,
        prevRowSets,
        prevBottomWallRow,
        nextSetId,
    );
    nextSetId = sets.nextId;
    addRightWall(result, sets.sets, i);
    addBottomWall(result, sets.sets, i);

    prevBottomWallRow = result.bottomWall[i];
    prevRowSets = sets.sets;
  }
  addLastLine(result, prevRowSets, nextSetId);
  return result;
}

export default getRandomMaze;
