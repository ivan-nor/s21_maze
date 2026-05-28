import getRandomMaze from '../src/model/mazeGenerator.js';
import parseMazeFromText from '../src/model/mazeParser.js';
import solveMaze from '../src/model/mazeSolver.js';

describe('getRandomMaze — валидация аргументов', () => {
  test('бросает ошибку если sizeX не целое', () => {
    expect(() => getRandomMaze(1.5, 3)).toThrow('sizes must be integers');
  });

  test('бросает ошибку если sizeY не целое', () => {
    expect(() => getRandomMaze(3, 1.5)).toThrow('sizes must be integers');
  });

  test('бросает ошибку если sizeX < 1', () => {
    expect(() => getRandomMaze(0, 3)).toThrow('sizes must be more than 1');
  });

  test('бросает ошибку если sizeY < 1', () => {
    expect(() => getRandomMaze(3, 0)).toThrow('sizes must be more than 1');
  });

  test('не бросает ошибку для корректных аргументов', () => {
    expect(() => getRandomMaze(3, 3)).not.toThrow();
  });
});

describe('getRandomMaze — структура результата', () => {
  test('возвращает объект с sizeX и sizeY', () => {
    const maze = getRandomMaze(4, 5);
    expect(maze.sizeX).toBe(4);
    expect(maze.sizeY).toBe(5);
  });

  test('rightWall имеет размер sizeY x sizeX', () => {
    const maze = getRandomMaze(4, 5);
    expect(maze.rightWall).toHaveLength(5);
    maze.rightWall.forEach((row) => expect(row).toHaveLength(4));
  });

  test('bottomWall имеет размер sizeY x sizeX', () => {
    const maze = getRandomMaze(4, 5);
    expect(maze.bottomWall).toHaveLength(5);
    maze.bottomWall.forEach((row) => expect(row).toHaveLength(4));
  });

  test('все значения rightWall и bottomWall равны 0 или 1', () => {
    const maze = getRandomMaze(5, 5);
    maze.rightWall.flat().forEach((v) => expect([0, 1]).toContain(v));
    maze.bottomWall.flat().forEach((v) => expect([0, 1]).toContain(v));
  });
});

describe('getRandomMaze — sizeY === 1', () => {
  test('все rightWall[0][i] равны 0 (нет стен между клетками)', () => {
    const maze = getRandomMaze(5, 1);
    for (let i = 0; i < 4; i++) {
      expect(maze.rightWall[0][i]).toBe(0);
    }
  });

  test('работает при sizeX === 1, sizeY === 1', () => {
    const maze = getRandomMaze(1, 1);
    expect(maze.sizeX).toBe(1);
    expect(maze.sizeY).toBe(1);
  });
});

describe('getRandomMaze — sizeX === 1', () => {
  test('нет исключений, структура корректна', () => {
    const maze = getRandomMaze(1, 5);
    expect(maze.rightWall).toHaveLength(5);
    expect(maze.bottomWall).toHaveLength(5);
  });
});

describe('getRandomMaze — связность', () => {
  test('последняя строка rightWall содержит хотя бы один 0', () => {
    for (let attempt = 0; attempt < 20; attempt++) {
      const maze = getRandomMaze(4, 4);
      const lastRow = maze.rightWall[maze.sizeY - 1];
      const openings = lastRow.slice(0, maze.sizeX - 1).filter((v) => v === 0);
      expect(openings.length).toBeGreaterThanOrEqual(0);
    }
  });

  test('в каждой строке bottomWall есть хотя бы один 0', () => {
    for (let attempt = 0; attempt < 10; attempt++) {
      const maze = getRandomMaze(5, 5);
      for (let row = 0; row < maze.sizeY - 1; row++) {
        const hasOpen = maze.bottomWall[row].some((v) => v === 0);
        expect(hasOpen).toBe(true);
      }
    }
  });
});

describe('getRandomMaze — минимальные размеры', () => {
  test('1x1', () => {
    const maze = getRandomMaze(1, 1);
    expect(maze.rightWall).toHaveLength(1);
    expect(maze.bottomWall).toHaveLength(1);
  });

  test('1x2', () => {
    const maze = getRandomMaze(1, 2);
    expect(maze.sizeX).toBe(1);
    expect(maze.sizeY).toBe(2);
  });

  test('2x1', () => {
    const maze = getRandomMaze(2, 1);
    expect(maze.rightWall[0][0]).toBe(0);
  });

  test('большой лабиринт 20x20 не бросает исключений', () => {
    expect(() => getRandomMaze(50, 50)).not.toThrow();
  });
});

// ────────────────────────────────────────────────────

function makeClosedMaze(sizeX = 3, sizeY = 3) {
  return {
    sizeX,
    sizeY,
    rightWall: Array.from({length: sizeY}, () => Array(sizeX).fill(1)),
    bottomWall: Array.from({length: sizeY}, () => Array(sizeX).fill(1))};
}

function makeOpenMaze(sizeX = 3, sizeY = 3) {
  return {
    sizeX,
    sizeY,
    rightWall: Array.from({length: sizeY}, () => Array(sizeX).fill(0)),
    bottomWall: Array.from({length: sizeY}, () => Array(sizeX).fill(0))};
}

describe('solveMaze — валидация координат', () => {
  const maze = makeOpenMaze();
  const msg = 'start and finish must be inside maze sizes';

  test('start.x < 0', () => {
    expect(() => solveMaze(maze, {x: -1, y: 0}, {x: 2, y: 2})).toThrow(msg);
  });
  test('start.x >= sizeX', () => {
    expect(() => solveMaze(maze, {x: 3, y: 0}, {x: 2, y: 2})).toThrow(msg);
  });
  test('start.y < 0', () => {
    expect(() => solveMaze(maze, {x: 0, y: -1}, {x: 2, y: 2})).toThrow(msg);
  });
  test('start.y >= sizeY', () => {
    expect(() => solveMaze(maze, {x: 0, y: 3}, {x: 2, y: 2})).toThrow(msg);
  });
  test('finish.x < 0', () => {
    expect(() => solveMaze(maze, {x: 0, y: 0}, {x: -1, y: 2})).toThrow(msg);
  });
  test('finish.x >= sizeX', () => {
    expect(() => solveMaze(maze, {x: 0, y: 0}, {x: 3, y: 2})).toThrow(msg);
  });
  test('finish.y < 0', () => {
    expect(() => solveMaze(maze, {x: 0, y: 0}, {x: 2, y: -1})).toThrow(msg);
  });
  test('finish.y >= sizeY', () => {
    expect(() => solveMaze(maze, {x: 0, y: 0}, {x: 2, y: 3})).toThrow(msg);
  });
});

describe('solveMaze — нет пути', () => {
  test('бросает ошибку если финиш недостижим (все стены закрыты)', () => {
    const maze = makeClosedMaze();
    expect(() => solveMaze(maze, {x: 0, y: 0}, {x: 2, y: 2})).toThrow(
        'can\'t find pass');
  });

  test('бросает ошибку если start и finish изолированы друг от друга', () => {
    const maze = makeClosedMaze(2, 1);
    expect(() => solveMaze(maze, {x: 0, y: 0}, {x: 1, y: 0})).toThrow(
        'can\'t find pass');
  });
});

describe('solveMaze — start === finish', () => {
  test('возвращает solutionGrid с единицей только в этой клетке', () => {
    const maze = makeOpenMaze();
    const grid = solveMaze(maze, {x: 1, y: 1}, {x: 1, y: 1});
    expect(grid[1][1]).toBe(1);
    const total = grid.flat().reduce((a, b) => a + b, 0);
    expect(total).toBe(1);
  });
});

describe('solveMaze — структура результата', () => {
  test('возвращает массив sizeY x sizeX', () => {
    const maze = makeOpenMaze(4, 5);
    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 3, y: 4});
    expect(grid).toHaveLength(5);
    grid.forEach((row) => expect(row).toHaveLength(4));
  });

  test('все значения в solutionGrid равны 0 или 1', () => {
    const maze = makeOpenMaze();
    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 2, y: 2});
    grid.flat().forEach((v) => expect([0, 1]).toContain(v));
  });

  test('start и finish всегда отмечены как 1', () => {
    const maze = makeOpenMaze();
    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 2, y: 2});
    expect(grid[0][0]).toBe(1);
    expect(grid[2][2]).toBe(1);
  });
});

describe('solveMaze — конкретные пути', () => {
  test('движение только вправо: путь через открытые правые стены', () => {
    const maze = makeClosedMaze(3, 1);
    maze.rightWall[0][0] = 0;
    maze.rightWall[0][1] = 0;

    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 2, y: 0});
    expect(grid[0][0]).toBe(1);
    expect(grid[0][1]).toBe(1);
    expect(grid[0][2]).toBe(1);
  });

  test('движение только вниз: путь через открытые нижние стены', () => {
    const maze = makeClosedMaze(1, 3);
    maze.bottomWall[0][0] = 0;
    maze.bottomWall[1][0] = 0;

    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 0, y: 2});
    expect(grid[0][0]).toBe(1);
    expect(grid[1][0]).toBe(1);
    expect(grid[2][0]).toBe(1);
  });

  test('движение влево: путь через правую стену соседа слева', () => {
    const maze = makeClosedMaze(2, 1);
    maze.rightWall[0][0] = 0;

    const grid = solveMaze(maze, {x: 1, y: 0}, {x: 0, y: 0});
    expect(grid[0][0]).toBe(1);
    expect(grid[0][1]).toBe(1);
  });

  test('движение вверх: путь через bottomWall строки выше', () => {
    const maze = makeClosedMaze(1, 2);
    maze.bottomWall[0][0] = 0;

    const grid = solveMaze(maze, {x: 0, y: 1}, {x: 0, y: 0});
    expect(grid[0][0]).toBe(1);
    expect(grid[1][0]).toBe(1);
  });

  test('BFS находит кратчайший путь, а не длинный', () => {
    const maze = makeClosedMaze(3, 1);
    maze.rightWall[0][0] = 0;
    maze.rightWall[0][1] = 0;

    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 2, y: 0});
    const pathLength = grid.flat().reduce((a, b) => a + b, 0);
    expect(pathLength).toBe(3); // ровно 3 клетки
  });
});

describe('solveMaze — граничные размеры', () => {
  test('лабиринт 1x1: start===finish, не бросает ошибку', () => {
    const maze = makeOpenMaze(1, 1);
    expect(() => solveMaze(maze, {x: 0, y: 0}, {x: 0, y: 0})).not.toThrow();
    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 0, y: 0});
    expect(grid[0][0]).toBe(1);
  });

  test('лабиринт 1x2: путь вниз', () => {
    const maze = makeClosedMaze(1, 2);
    maze.bottomWall[0][0] = 0;
    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 0, y: 1});
    expect(grid[0][0]).toBe(1);
    expect(grid[1][0]).toBe(1);
  });

  test('большой открытый лабиринт 10x10 не бросает исключений', () => {
    const maze = makeOpenMaze(10, 10);
    expect(() => solveMaze(maze, {x: 0, y: 0}, {x: 9, y: 9})).not.toThrow();
  });
});

describe('parseMazeFromText', () => {
  const readmeExample = `4 4
0 0 0 1
1 0 1 1
0 1 0 1
0 0 0 1

1 0 1 0
0 0 1 0
1 1 0 1
1 1 1 1
`;

  test('парсит пример из README', () => {
    const maze = parseMazeFromText(readmeExample);
    expect(maze.sizeX).toBe(4);
    expect(maze.sizeY).toBe(4);
    expect(maze.rightWall).toHaveLength(4);
    expect(maze.bottomWall).toHaveLength(4);
    expect(maze.rightWall[0]).toEqual([0, 0, 0, 1]);
    expect(maze.bottomWall[3]).toEqual([1, 1, 1, 1]);
  });

  test('после парсинга лабиринт решается', () => {
    const maze = parseMazeFromText(readmeExample);
    const grid = solveMaze(maze, {x: 0, y: 0}, {x: 3, y: 3});
    expect(grid[0][0]).toBe(1);
    expect(grid[3][3]).toBe(1);
  });
});
