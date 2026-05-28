function downloadMazeFile(content) {
  const filename = 'maze.txt';
  const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function stringifyObject(maze) {
  let content = '';
  content += maze.sizeX;
  content += ' ';
  content += maze.sizeY + '\n';

  for (let i = 0; i < maze.rightWall.length; i++) {
    for (let j = 0; j < maze.rightWall[i].length; j++) {
      content += maze.rightWall[i][j];
      if (j !== maze.rightWall[i].length - 1) content += ' ';
    }
    content += '\n';
  }

  content += '\n';

  for (let i = 0; i < maze.bottomWall.length; i++) {
    for (let j = 0; j < maze.bottomWall[i].length; j++) {
      content += maze.bottomWall[i][j];
      if (j !== maze.bottomWall[i].length - 1) content += ' ';
    }
    content += '\n';
  }

  return content;
}

function saveMaze(maze) {
  const content = stringifyObject(maze);
  downloadMazeFile(content);
}

export default saveMaze;
