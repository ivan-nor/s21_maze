function getRandomCave(sizeX, sizeY, bornChance = 0.5) {
  if (sizeX < 2 || sizeX > 50 || sizeY < 2 || sizeY > 50) {
    throw new Error('Cave size must be between 2 and 50');
  }
  const cave = {
    sizeX: null,
    sizeY: null,
    grid: [],
  };
  cave.sizeX = sizeX;
  cave.sizeY = sizeY;
  cave.grid = Array.from({length: sizeY}, () =>
    Array.from({length: sizeX}, () => Number(Math.random() < bornChance)));
  return cave;
}

export default getRandomCave;
