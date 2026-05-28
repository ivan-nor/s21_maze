import {useEffect, useRef} from 'react';
import {Box} from '@mantine/core';
import {useAppConfig} from '../context/AppConfigContext';

function Cave({cave}) {
  const {
    canvas: {size: CANVAS_SIZE},
    colors: {background, walls},
  } = useAppConfig();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!cave || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = CANVAS_SIZE * dpr;
    canvas.height = CANVAS_SIZE * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    const {sizeX, sizeY, grid} = cave;

    const cellWidth = CANVAS_SIZE / sizeX;
    const cellHeight = CANVAS_SIZE / sizeY;
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.fillStyle = background.light;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    for (let y = 0; y < sizeY; y += 1) {
      for (let x = 0; x < sizeX; x += 1) {
        ctx.fillStyle = grid[y][x] === 1 ?
          walls.light :
          background.light;
        ctx.fillRect(x * cellWidth, y * cellHeight, cellWidth, cellHeight);
      }
    }
  }, [
    cave,
    background,
    walls,
  ]);

  if (!cave) return null;

  return (
    <Box
      component="canvas"
      ref={canvasRef}
      width={CANVAS_SIZE}
      height={CANVAS_SIZE}
      w={CANVAS_SIZE}
      h={CANVAS_SIZE}
    />
  );
}

export default Cave;
