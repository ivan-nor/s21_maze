import doCaveStep from "../src/model/caveStep.js";
import getRandomCave from "../src/model/caveGenerator.js";

describe('getRandomCave — валидация аргументов', () => {
  test('бросает ошибку если sizeX < 2', () => {
    expect(() => getRandomCave(1, 5)).toThrow('Cave size must be between 2 and 50');
  });

  test('бросает ошибку если sizeX > 50', () => {
    expect(() => getRandomCave(51, 5)).toThrow('Cave size must be between 2 and 50');
  });

  test('бросает ошибку если sizeY < 2', () => {
    expect(() => getRandomCave(5, 1)).toThrow('Cave size must be between 2 and 50');
  });

  test('бросает ошибку если sizeY > 50', () => {
    expect(() => getRandomCave(5, 51)).toThrow('Cave size must be between 2 and 50');
  });

  test('не бросает ошибку для корректных аргументов', () => {
    expect(() => getRandomCave(5, 5)).not.toThrow();
  });
});

describe('doCaveStep — валидация аргументов', () => {
  test('бросает ошибку если birthLimit < 0', () => {
    const cave = getRandomCave(5, 5);
    expect(() => doCaveStep(cave, -1, 3)).toThrow('Limits must be 0 - 7 range');
  });

  test('бросает ошибку если birthLimit > 7', () => {
    const cave = getRandomCave(5, 5);
    expect(() => doCaveStep(cave, 8, 3)).toThrow('Limits must be 0 - 7 range');
  });

  test('бросает ошибку если deathLimit < 0', () => {
    const cave = getRandomCave(5, 5);
    expect(() => doCaveStep(cave, 3, -1)).toThrow('Limits must be 0 - 7 range');
  });

  test('бросает ошибку если deathLimit > 7', () => {
    const cave = getRandomCave(5, 5);
    expect(() => doCaveStep(cave, 3, 8)).toThrow('Limits must be 0 - 7 range');
  });

  test('не бросает ошибку для корректных аргументов', () => {
    const cave = getRandomCave(10, 10);
    expect(() => doCaveStep(cave, 3, 3)).not.toThrow();
  });
});
