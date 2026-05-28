import {OPEN} from './constants.js'; // FIXME: проверить необходим ли WALL

function solveMaze(maze, start, finish) {
  if (
    start.x < 0 ||
    start.x >= maze.sizeX ||
    start.y < 0 ||
    start.y >= maze.sizeY ||
    finish.x < 0 ||
    finish.x >= maze.sizeX ||
    finish.y < 0 ||
    finish.y >= maze.sizeY
  ) {
    throw new Error('start and finish must be inside maze sizes');
  }

  const visited = new Array(maze.sizeY)
      .fill()
      .map(() => Array(maze.sizeX).fill(null));

  visited[start.y][start.x] = [-1, -1];

  const queue = [];
  queue.push([start.y, start.x]);

  while (queue.length > 0) {
    const current = queue.shift();
    const cy = current[0];
    const cx = current[1];
    if (current[0] === finish.y && current[1] === finish.x) break;

    if (
      cy + 1 < maze.sizeY &&
      maze.bottomWall[cy][cx] === OPEN &&
      visited[cy + 1][cx] === null
    ) {
      visited[cy + 1][cx] = current;
      queue.push([cy + 1, cx]);
    }
    if (
      cx + 1 < maze.sizeX &&
      maze.rightWall[cy][cx] === OPEN &&
      visited[cy][cx + 1] === null
    ) {
      visited[cy][cx + 1] = current;
      queue.push([cy, cx + 1]);
    }
    if (
      cx - 1 >= 0 &&
      maze.rightWall[cy][cx - 1] === OPEN &&
      visited[cy][cx - 1] === null
    ) {
      visited[cy][cx - 1] = current;
      queue.push([cy, cx - 1]);
    }
    if (
      cy - 1 >= 0 &&
      maze.bottomWall[cy - 1][cx] === OPEN &&
      visited[cy - 1][cx] === null
    ) {
      visited[cy - 1][cx] = current;
      queue.push([cy - 1, cx]);
    }
  }

  if (visited[finish.y][finish.x] === null) throw new Error('can\'t find pass');
  const solution = [];

  let current = [finish.y, finish.x];
  while (current[0] != -1) {
    solution.push(current);
    current = visited[current[0]][current[1]];
  }

  const solutionGrid = new Array(maze.sizeY)
      .fill()
      .map(() => Array(maze.sizeX).fill(0));
  for (const i of solution) {
    solutionGrid[i[0]][i[1]] = 1;
  }

  return solutionGrid;
}

export default solveMaze;
