import {useEffect, useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';
import {
  Button,
  Checkbox,
  Container,
  Stack,
  Tabs,
  Text,
} from '@mantine/core';
import {useTranslation} from 'react-i18next';
import Maze from '../components/Maze';
import PageHeader from '../components/PageHeader';
import SizeInputs from '../components/SizeInputs';
import FileLoad from '../components/FileLoad';
import FormError from '../components/FormError';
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

  const [error, setError] = useState(null);

  const [maze, setMaze] = useState(state?.maze ?? null);
  const [sourcePath, setSourcePath] = useState(state?.sourcePath ?? null);
  const [mazeSize, setMazeSize] = useState({x: defaultSize, y: defaultSize});

  const [selectedFile, setSelectedFile] = useState(null);

  const [startPoint, setStartPoint] = useState(null);
  const [finishPoint, setFinishPoint] = useState(null);
  const [nextPointToSet, setNextPointToSet] = useState('start');
  const [solution, setSolution] = useState(null);
  const [isSolved, setIsSolved] = useState(false);

  const handleGenerate = () => {
    setError(null);

    try {
      setMaze(getRandomMaze(mazeSize.x, mazeSize.y));
      setSourcePath(null);
    } catch {
      setError('errors.mazeGenerateFailed');
    }
  };

  const handleFileChange = (file) => {
    setSelectedFile(file ?? null);
    setError(null);
  };

  const handleLoadFromFile = async () => {
    setError(null);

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
    } catch {
      setError('errors.fileLoadFailed');
    }
  };

  useEffect(() => {
    setError(null);
    setStartPoint(null);
    setFinishPoint(null);
    setNextPointToSet('start');
    setSolution(null);
    setIsSolved(false);
  }, [maze]);

  useEffect(() => {
    if (!maze || !startPoint || !finishPoint) {
      setSolution(null);
      setIsSolved(false);
      setError(null);
      return;
    }

    try {
      setSolution(solveMaze(maze, startPoint, finishPoint));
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

    if (!startPoint || nextPointToSet === 'start') {
      setStartPoint(point);
      setFinishPoint(null);
      setNextPointToSet('finish');
      setIsSolved(false);
      return;
    }

    setFinishPoint(point);
    setNextPointToSet('start');
  };

  return (
    <Container size="xl" py="xl" px={0}>
      <Stack align="center">
        <PageHeader title={t('maze.title')} />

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
          <Stack align="center">
            <SizeInputs
              width={mazeSize.x}
              height={mazeSize.y}
              min={minSize}
              max={maxSize}
              widthLabel={t('home.width')}
              heightLabel={t('home.height')}
              onWidthChange={(value) =>
                setMazeSize((prev) => ({...prev, x: value}))
              }
              onHeightChange={(value) =>
                setMazeSize((prev) => ({...prev, y: value}))
              }
            />
            <Button onClick={handleGenerate}>{t('home.generateOnly')}</Button>
            {!maze && <FormError messageKey={error} />}
          </Stack>
        )}

        {mode === 'load' && (
          <Stack align="center" gap="md" w="100%" px="md">
            <FileLoad
              accept=".txt,text/plain"
              value={selectedFile}
              onFileChange={handleFileChange}
              onSubmit={handleLoadFromFile}
              submitLabel={t('home.loadMaze')}
              placeholder={t('home.selectFile')}
            />
            <FormError messageKey={error} />
            {sourcePath && <Text>{t('maze.source', {sourcePath})}</Text>}
          </Stack>
        )}

        {mode === 'generate' && maze && (
          <>
            {sourcePath && (
              <Text>{t('maze.source', {sourcePath})}</Text>
            )}
            <Checkbox
              label={t('maze.showSolution')}
              checked={isSolved}
              disabled={!solution}
              onChange={() => setIsSolved(!isSolved)}
            />
            <FormError messageKey={error} />
            <Maze
              maze={maze}
              solution={solution}
              solved={isSolved}
              startPoint={startPoint}
              finishPoint={finishPoint}
              showPointMarkers={Boolean(startPoint || finishPoint)}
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
        )}
      </Stack>
    </Container>
  );
}

export default MazePage;
