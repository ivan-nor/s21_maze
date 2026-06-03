import {useEffect, useRef, useState} from 'react';
import {Box, useMantineColorScheme} from '@mantine/core';
import {useAppConfig} from '../context/AppConfigContext';
const canvasScrollStyle = {
  width: '100%',
  minWidth: 0,
  overflow: 'auto',
  WebkitOverflowScrolling: 'touch',
};

function Maze({
  maze,
  solution,
  solved,
  startPoint,
  finishPoint,
  showPointMarkers,
  onCellClick,
}) {
  const {colorScheme} = useMantineColorScheme();
  const {
    canvas: {size: CANVAS_SIZE},
    colors: {
      background,
      walls,
      solution: solutionColor,
      markers,
      hover,
    },
  } = useAppConfig();
  const canvasRef = useRef(null);
  const [hoverCell, setHoverCell] = useState(null);

  useEffect(() => {
    if (!maze || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = CANVAS_SIZE * dpr;
    canvas.height = CANVAS_SIZE * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    const {sizeX, sizeY, rightWall, bottomWall} = maze;

    const cellWidth = CANVAS_SIZE / sizeX;
    const cellHeight = CANVAS_SIZE / sizeY;
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.fillStyle = colorScheme === 'dark' ? background.dark : background.light;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    const hasWall = (x, y, nx, ny) => {
      if (nx === x + 1 && ny === y) return rightWall[y][x] !== 1;
      if (nx === x - 1 && ny === y) return rightWall[y][x - 1] !== 1;
      if (nx === x && ny === y + 1) return bottomWall[y][x] !== 1;
      if (nx === x && ny === y - 1) return bottomWall[y - 1][x] !== 1;
      return false;
    };
    const borderOffset = 1;

    const wallPath = new Path2D();
    const solutionPath = new Path2D();

    // перебираем все клетки
    for (let y = 0; y < sizeY; y += 1) {
      for (let x = 0; x < sizeX; x += 1) {
        const x0 = x * cellWidth;
        const y0 = y * cellHeight;
        const x1 = x0 + cellWidth;
        const y1 = y0 + cellHeight;
        const centerX = x0 + cellWidth / 2;
        const centerY = y0 + cellHeight / 2;

        // рисуем левую границу
        if (x === 0) {
          wallPath.moveTo(borderOffset, y0 + (y === 0 ? borderOffset : 0));
          wallPath.lineTo(
              borderOffset,
              y1 - (y === sizeY - 1 ? borderOffset : 0),
          );
        }

        // рисуем верхнюю границу
        if (y === 0) {
          wallPath.moveTo(x0 + (x === 0 ? borderOffset : 0), borderOffset);
          wallPath.lineTo(
              x1 - (x === sizeX - 1 ? borderOffset : 0),
              borderOffset,
          );
        }

        // рисуем правую границу
        if (rightWall[y][x] === 1) {
          const drawX = x === sizeX - 1 ? CANVAS_SIZE - borderOffset : x1;
          const drawY0 = y === 0 ? y0 + borderOffset : y0;
          const drawY1 = y === sizeY - 1 ? y1 - borderOffset : y1;
          wallPath.moveTo(drawX, drawY0);
          wallPath.lineTo(drawX, drawY1);
        }

        // рисуем нижнюю границу
        if (bottomWall[y][x] === 1) {
          const drawY = y === sizeY - 1 ? CANVAS_SIZE - borderOffset : y1;
          const drawX0 = x === 0 ? x0 + borderOffset : x0;
          const drawX1 = x === sizeX - 1 ? x1 - borderOffset : x1;
          wallPath.moveTo(drawX0, drawY);
          wallPath.lineTo(drawX1, drawY);
        }

        // рисуем решение
        if (solved && solution?.[y]?.[x] === 1) {
          const rightIsSolution =
            x + 1 < sizeX && solution?.[y]?.[x + 1] === 1;
          const downIsSolution =
            y + 1 < sizeY && solution?.[y + 1]?.[x] === 1;

          if (rightIsSolution && hasWall(x, y, x + 1, y)) {
            solutionPath.moveTo(centerX, centerY);
            solutionPath.lineTo(centerX + cellWidth, centerY);
          }

          if (downIsSolution && hasWall(x, y, x, y + 1)) {
            solutionPath.moveTo(centerX, centerY);
            solutionPath.lineTo(centerX, centerY + cellHeight);
          }
        }
      }
    }

    // рисуем решение
    if (solved) {
      ctx.strokeStyle = solutionColor;
      ctx.lineWidth = 1;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'butt';
      ctx.stroke(solutionPath);
    }

    // рисуем hover-эффект над клеткой
    if (hoverCell) {
      const hoverX = (hoverCell.x + 0.5) * cellWidth;
      const hoverY = (hoverCell.y + 0.5) * cellHeight;
      const cellMinSide = Math.min(cellWidth, cellHeight);
      const maxRadiusInsideCell = Math.max(2, cellMinSide / 2 - 1);
      const hoverRadius = Math.max(2, maxRadiusInsideCell * 0.58);
      const blurRadius = Math.max(1, maxRadiusInsideCell - hoverRadius);
      const innerColor =
        colorScheme === 'dark' ? hover.inner.dark : hover.inner.light;
      const outerColor =
        colorScheme === 'dark' ? hover.outer.dark : hover.outer.light;
      const gradient = ctx.createRadialGradient(
          hoverX,
          hoverY,
          Math.max(1, hoverRadius * 0.25),
          hoverX,
          hoverY,
          hoverRadius + blurRadius,
      );
      gradient.addColorStop(0, innerColor);
      gradient.addColorStop(1, outerColor);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(hoverX, hoverY, hoverRadius + blurRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    if (showPointMarkers) {
      const drawPointMarker = (point, color) => {
        if (!point) return;
        const markerX = (point.x + 0.5) * cellWidth;
        const markerY = (point.y + 0.5) * cellHeight;
        const markerRad = Math.max(2, Math.min(cellWidth, cellHeight) * 0.18);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(markerX, markerY, markerRad, 0, Math.PI * 2);
        ctx.fill();
      };

      drawPointMarker(startPoint, markers.start);
      drawPointMarker(finishPoint, markers.finish);
    }

    ctx.strokeStyle = colorScheme === 'dark' ? walls.dark : walls.light;
    ctx.lineWidth = 2;
    ctx.stroke(wallPath);
  }, [
    maze,
    solution,
    solved,
    colorScheme,
    background,
    walls,
    solutionColor,
    markers,
    hover,
    startPoint,
    finishPoint,
    showPointMarkers,
    hoverCell,
  ]);

  const handleCanvasClick = (event) => {
    if (!maze || !onCellClick) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width - 1));
    const y = Math.max(0, Math.min(event.clientY - rect.top, rect.height - 1));
    const cellX = Math.floor((x / rect.width) * maze.sizeX);
    const cellY = Math.floor((y / rect.height) * maze.sizeY);
    onCellClick({x: cellX, y: cellY});
  };

  const handleCanvasMouseMove = (event) => {
    if (!maze) {
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width - 1));
    const y = Math.max(0, Math.min(event.clientY - rect.top, rect.height - 1));
    const cellX = Math.floor((x / rect.width) * maze.sizeX);
    const cellY = Math.floor((y / rect.height) * maze.sizeY);
    setHoverCell({x: cellX, y: cellY});
  };

  const handleCanvasMouseLeave = () => {
    setHoverCell(null);
  };

  if (!maze) return null;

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
        style={{display: 'block', cursor: 'pointer'}}
        onClick={handleCanvasClick}
        onMouseMove={handleCanvasMouseMove}
        onMouseLeave={handleCanvasMouseLeave}
      />
    </div>
  );
}

export default Maze;
