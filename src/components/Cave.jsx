import {useEffect, useRef} from 'react';
import {Box, useMantineColorScheme} from '@mantine/core';
import {useAppConfig} from '../context/AppConfigContext';
const canvasScrollStyle = {
  width: '100%',
  minWidth: 0,
  overflow: 'auto',
  WebkitOverflowScrolling: 'touch',
};

function Cave({cave}) {
  const {colorScheme} = useMantineColorScheme();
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

    const colBounds = Array.from({length: sizeX + 1}, (_, i) =>
      Math.round((i * CANVAS_SIZE) / sizeX),
    );
    const rowBounds = Array.from({length: sizeY + 1}, (_, i) =>
      Math.round((i * CANVAS_SIZE) / sizeY),
    );

    // закрашиваем фон
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.fillStyle = background.light;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // рисуем стены
    ctx.fillStyle = walls.light;
    for (let y = 0; y < sizeY; y += 1) {
      for (let x = 0; x < sizeX; x += 1) {
        if (grid[y][x] !== 1) {
          continue;
        }
        ctx.fillRect(
            colBounds[x],
            rowBounds[y],
            colBounds[x + 1] - colBounds[x],
            rowBounds[y + 1] - rowBounds[y],
        );
      }
    }

    // рисуем границу только в светлой теме
    if (colorScheme !== 'dark') {
      const borderOffset = 1;
      ctx.strokeStyle = walls.light;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(borderOffset, borderOffset);
      ctx.lineTo(CANVAS_SIZE - borderOffset, borderOffset);
      ctx.lineTo(CANVAS_SIZE - borderOffset, CANVAS_SIZE - borderOffset);
      ctx.lineTo(borderOffset, CANVAS_SIZE - borderOffset);
      ctx.closePath();
      ctx.stroke();
    }
  }, [
    cave,
    colorScheme,
    background,
    walls,
  ]);

  if (!cave) return null;

  return (
    <div style={canvasScrollStyle}>
      <Box
        component="canvas"
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        w={CANVAS_SIZE}
        h={CANVAS_SIZE}
        mx="auto"
        style={{display: 'block'}}
      />
    </div>
  );
}

export default Cave;
