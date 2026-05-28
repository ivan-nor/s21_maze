export default function parseMazeFromText(fileContent) {
  const lines = fileContent
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line !== '');

  const [sizeX, sizeY] = lines[0].split(' ').map(Number);

  const maze = {
    sizeX,
    sizeY,
    rightWall: [],
    bottomWall: [],
  };

  for (let i = 0; i < sizeY; i += 1) {
    maze.rightWall.push(lines[1 + i].split(' ').map(Number));
  }

  for (let i = 0; i < sizeY; i += 1) {
    maze.bottomWall.push(lines[1 + sizeY + i].split(' ').map(Number));
  }

  return maze;
}
