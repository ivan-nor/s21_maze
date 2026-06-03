import {useEffect, useState} from 'react';
import {
  Box,
  Button,
  Container,
  Group,
  NumberInput,
  SimpleGrid,
  Stack,
} from '@mantine/core';
import {useTranslation} from 'react-i18next';
import Cave from '../components/Cave';
import FormError from '../components/FormError';
import PageHeader from '../components/PageHeader';
import {selectInputOnFocus} from '../components/SizeInputs';
import {useAppConfig} from '../context/AppConfigContext';
import getRandomCave from '../model/caveGenerator';
import doCaveStep from '../model/caveStep';

const caveParamInputStyles = {
  root: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  wrapper: {
    marginTop: 'auto',
  },
};

function CavePage() {
  const {t} = useTranslation();
  const {
    cave: {
      defaultSize,
      minSize,
      maxSize,
      defaultBornChance,
      defaultBirthLimit,
      defaultDeathLimit,
      defaultDelay,
    },
  } = useAppConfig();
  const [size, setSize] = useState({x: defaultSize, y: defaultSize});
  const [cave, setCave] = useState(null);
  const [bornChancePercent, setBornChancePercent] = useState(
      defaultBornChance * 100,
  );
  const [birthLimit, setBirthLimit] = useState(defaultBirthLimit);
  const [deathLimit, setDeathLimit] = useState(defaultDeathLimit);
  const [stepDelayMs, setStepDelayMs] = useState(defaultDelay);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = () => {
    setError(null);

    try {
      setCave(getRandomCave(size.x, size.y, bornChancePercent / 100));
      setIsAutoRunning(false);
    } catch {
      setError('errors.caveGenerateFailed');
    }
  };

  const handleStep = () => {
    if (!cave) {
      return;
    }

    setError(null);

    try {
      setCave(doCaveStep(cave, birthLimit, deathLimit));
    } catch {
      setError('errors.caveStepFailed');
    }
  };

  useEffect(() => {
    if (!isAutoRunning || !cave) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setCave((prevCave) => {
        if (!prevCave) {
          return prevCave;
        }
        try {
          return doCaveStep(prevCave, birthLimit, deathLimit);
        } catch {
          setError('errors.caveStepFailed');
          setIsAutoRunning(false);
          return prevCave;
        }
      });
    }, stepDelayMs);

    return () => clearInterval(intervalId);
  }, [isAutoRunning, cave, birthLimit, deathLimit, stepDelayMs]);

  useEffect(() => {
    setError(null);
  }, [cave]);

  return (
    <Container size="xl" py="xl" px={0}>
      <Stack align="center">
        <PageHeader title={t('cave.title')} />

        <SimpleGrid
          cols={{base: 2, md: 6}}
          spacing="md"
          w="100%"
          maw={960}
          px="md"
          styles={{container: {alignItems: 'stretch'}}}
        >
          <Box h="100%">
            <NumberInput
              label={t('home.width')}
              min={minSize}
              max={maxSize}
              value={size.x}
              onChange={(value) => setSize((prev) => ({...prev, x: value}))}
              onFocus={selectInputOnFocus}
              styles={caveParamInputStyles}
            />
          </Box>
          <Box h="100%">
            <NumberInput
              label={t('home.height')}
              min={minSize}
              max={maxSize}
              value={size.y}
              onChange={(value) => setSize((prev) => ({...prev, y: value}))}
              onFocus={selectInputOnFocus}
              styles={caveParamInputStyles}
            />
          </Box>
          <Box h="100%">
            <NumberInput
              label={t('cave.birthLimit')}
              min={0}
              max={7}
              value={birthLimit}
              onChange={setBirthLimit}
              onFocus={selectInputOnFocus}
              styles={caveParamInputStyles}
            />
          </Box>
          <Box h="100%">
            <NumberInput
              label={t('cave.deathLimit')}
              min={0}
              max={7}
              value={deathLimit}
              onChange={setDeathLimit}
              onFocus={selectInputOnFocus}
              styles={caveParamInputStyles}
            />
          </Box>
          <Box h="100%">
            <NumberInput
              label={t('cave.initialChance')}
              min={0}
              max={100}
              step={1}
              suffix="%"
              value={bornChancePercent}
              onChange={setBornChancePercent}
              onFocus={selectInputOnFocus}
              styles={caveParamInputStyles}
            />
          </Box>
          <Box h="100%">
            <NumberInput
              label={t('cave.stepDelayMs')}
              min={50}
              max={10000}
              value={stepDelayMs}
              onChange={setStepDelayMs}
              onFocus={selectInputOnFocus}
              styles={caveParamInputStyles}
            />
          </Box>
        </SimpleGrid>

        <Group gap="md" justify="center" wrap="wrap">
          <Button onClick={handleGenerate}>{t('cave.generate')}</Button>
          <Button onClick={handleStep} disabled={!cave}>
            {t('cave.step')}
          </Button>
          <Button
            onClick={() => setIsAutoRunning((prev) => !prev)}
            disabled={!cave}
          >
            {isAutoRunning ? t('cave.stopAuto') : t('cave.startAuto')}
          </Button>
        </Group>

        <FormError messageKey={error} />

        <Cave cave={cave} />
      </Stack>
    </Container>
  );
}

export default CavePage;
