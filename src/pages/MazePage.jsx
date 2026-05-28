import {useEffect, useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';
import {
  Button,
  Checkbox,
  Container,
  Stack,
  Tabs,
  Text,
  Title,
} from '@mantine/core';
import {useTranslation} from 'react-i18next';
import Maze from '../components/Maze';
import SizeInputs from '../components/SizeInputs';
import FileLoad from '../components/FileLoad';
import {useAppConfig} from '../context/AppConfigContext';
import getRandomMaze from '../model/mazeGenerator';
import parseMazeFromText from '../model/mazeParser';
import solveMaze from '../model/mazeSolver';
import saveMaze from '../model/saveMazeToFile';

function MazePage() {
  const {t} = useTranslation();
  const {pathname, state} = useLocation();
  const navigate = useNavigate();
  const {
    maze: {defaultSize, minSize, maxSize},
  } = useAppConfig();
  const mode = pathname.endsWith('/load') ? 'load' : 'generate';
  const [maze, setMaze] = useState(state?.maze ?? null);
  const [sourcePath, setSourcePath] = useState(state?.sourcePath ?? null);
  const [mazeSize, setMazeSize] = useState({x: defaultSize, y: defaultSize});
  const [selectedFile, setSelectedFile] = useState(null);
  const [solution, setSolution] = useState(null);
  const [isSolved, setIsSolved] = useState(false);
  const [startPoint, setStartPoint] = useState(null);
  const [finishPoint, setFinishPoint] = useState(null);
  const [nextPointToSet, setNextPointToSet] = useState('start');
  const [hasPointSelection, setHasPointSelection] = useState(false);
  const [error, setError] = useState(null);
  const [hasTriedGenerate, setHasTriedGenerate] = useState(false);
  const [hasTriedLoad, setHasTriedLoad] = useState(false);

  const handleGenerate = () => {
    setHasTriedGenerate(true);
    setError(null);

    try {
      const generatedMaze = getRandomMaze(mazeSize.x, mazeSize.y);
      setMaze(generatedMaze);
      setSourcePath(null);
    } catch {
      setError('errors.mazeGenerateFailed');
    }
  };

  const handleFileChange = (file) => {
    setSelectedFile(file ?? null);
    setHasTriedLoad(false);
    setError(null);
  };

  const handleLoadFromFile = async () => {
    setHasTriedLoad(true);
    if (!selectedFile) {
      setError('errors.selectFileFirst');
      return;
    }

    try {
      const fileContent = await selectedFile.text();
      const loadedMaze = parseMazeFromText(fileContent);
      setMaze(loadedMaze);
      setSourcePath(selectedFile.name);
      setError(null);
      navigate('/maze/generate');
    } catch (error) {
      const message = error instanceof Error ? error.message.toLowerCase() : '';
      if (message.includes('json')) {
        setError('errors.invalidJson');
        return;
      }
      if (message.includes('maze') || message.includes('structure')) {
        setError('errors.invalidMazeShape');
        return;
      }
      setError('errors.fileLoadFailed');
    }
  };

  useEffect(() => {
    if (!maze) {
      setStartPoint(null);
      setFinishPoint(null);
      setNextPointToSet('start');
      return;
    }

    setStartPoint({x: 0, y: 0});
    setFinishPoint({x: maze.sizeX - 1, y: maze.sizeY - 1});
    setNextPointToSet('start');
    setHasPointSelection(false);
  }, [maze]);

  useEffect(() => {
    if (!maze || !startPoint || !finishPoint) {
      setSolution(null);
      setIsSolved(false);
      if (maze && hasPointSelection) {
        setError(null);
      }
      return;
    }

    try {
      const solvedPath = solveMaze(maze, startPoint, finishPoint);
      setSolution(solvedPath);
      setError(null);
    } catch {
      setSolution(null);
      setError('errors.mazeSolveFailed');
    }
  }, [maze, startPoint, finishPoint]);

  const handleMazeCellClick = (point) => {
    if (!maze) {
      return;
    }

    if (!hasPointSelection) {
      setHasPointSelection(true);
      setStartPoint(point);
      setFinishPoint(null);
      setNextPointToSet('finish');
      return;
    }

    if (nextPointToSet === 'start') {
      setStartPoint(point);
      setFinishPoint(null);
      setNextPointToSet('finish');
      return;
    }

    setFinishPoint(point);
    setNextPointToSet('start');
  };

  return (
    <Container size="xl" py="xl" px={0}>
      <Stack align="center">
        <Title order={1}>{t('maze.title')}</Title>
        <Tabs
          value={mode}
          onChange={(value) => {
            if (!value) return;
            setError(null);
            navigate(`/maze/${value}`);
          }}
        >
          <Tabs.List>
            <Tabs.Tab value="generate">{t('home.generate')}</Tabs.Tab>
            <Tabs.Tab value="load">{t('home.loadMaze')}</Tabs.Tab>
          </Tabs.List>
        </Tabs>

        {mode === 'generate' && (
          <Stack>
            <SizeInputs
              width={mazeSize.x}
              height={mazeSize.y}
              min={minSize}
              max={maxSize}
              onWidthChange={(value) =>
                setMazeSize({...mazeSize, x: Number(value) || defaultSize})
              }
              onHeightChange={(value) =>
                setMazeSize({...mazeSize, y: Number(value) || defaultSize})
              }
              widthLabel={t('home.width')}
              heightLabel={t('home.height')}
            />
            <Button onClick={handleGenerate}>{t('home.generateOnly')}</Button>
            {!maze && hasTriedGenerate && (
              <Text c="dimmed">{t('maze.notGenerated')}</Text>
            )}
          </Stack>
        )}

        {mode === 'load' && (
          <>
            <FileLoad
              accept=".txt,text/plain"
              value={selectedFile}
              onFileChange={handleFileChange}
              onSubmit={handleLoadFromFile}
              submitLabel={t('home.loadMaze')}
              placeholder={t('home.selectFile')}
            />
            {error && (
              <Text c="red" role="alert">
                {t(error)}
              </Text>
            )}
            {!sourcePath && hasTriedLoad && !!selectedFile && (
              <Text c="dimmed">{t('maze.notLoaded')}</Text>
            )}
          </>
        )}

        {mode === 'generate' && (
          <>
            {maze ? (
              <>
                <Checkbox
                  label={t('maze.showSolution')}
                  checked={isSolved}
                  disabled={!solution}
                  onChange={() => setIsSolved(!isSolved)}
                />
                <Maze
                  maze={maze}
                  solution={solution}
                  solved={isSolved}
                  startPoint={startPoint}
                  finishPoint={finishPoint}
                  showPointMarkers={hasPointSelection || isSolved}
                  onCellClick={handleMazeCellClick}
                />
                <Button
                  onClick={() => saveMaze(maze)}
                  color="green"
                  disabled={Boolean(sourcePath)}
                >
                  {t('maze.save')}
                </Button>
              </>
            ) : null}
          </>
        )}

        {mode === 'load' && (
          <>
            {sourcePath && <Text>{t('maze.source', {sourcePath})}</Text>}
          </>
        )}
      </Stack>
    </Container>
  );
}

export default MazePage;
