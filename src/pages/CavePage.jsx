import {useEffect, useState} from 'react';
import {
  Button,
  Container,
  Group,
  NumberInput,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import {useTranslation} from 'react-i18next';
import Cave from '../components/Cave';
import SizeInputs from '../components/SizeInputs';
import {useAppConfig} from '../context/AppConfigContext';
import getRandomCave from '../model/caveGenerator';
import doCaveStep from '../model/caveStep';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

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
  const [hasTriedGenerate, setHasTriedGenerate] = useState(false);

  const handleGenerate = () => {
    setHasTriedGenerate(true);
    try {
      setCave(getRandomCave(size.x, size.y, bornChancePercent / 100));
      setIsAutoRunning(false);
    } catch {}
  };

  const handleStep = () => {
    if (!cave) {
      return;
    }
    try {
      setCave(doCaveStep(cave, birthLimit, deathLimit));
    } catch {}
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
          return prevCave;
        }
      });
    }, stepDelayMs);

    return () => clearInterval(intervalId);
  }, [isAutoRunning, cave, birthLimit, deathLimit, stepDelayMs]);

  return (
    <Container size="xl" py="xl" px={0}>
      <Stack align="center">
        <Title order={1}>{t('cave.title')}</Title>
        <Text>{t('cave.generationSection')}</Text>
        <SizeInputs
          width={size.x}
          height={size.y}
          min={minSize}
          max={maxSize}
          onWidthChange={(value) =>
            setSize({...size, x: Number(value) || defaultSize})
          }
          onHeightChange={(value) =>
            setSize({...size, y: Number(value) || defaultSize})
          }
          widthLabel={t('home.width')}
          heightLabel={t('home.height')}
        />
        <Group>
          <NumberInput
            label={t('cave.initialChance')}
            min={0}
            max={100}
            step={1}
            clampBehavior="strict"
            suffix="%"
            value={bornChancePercent}
            onChange={(value) => {
              const parsedValue = Number(value);
              setBornChancePercent(clamp(
                  Number.isFinite(parsedValue) ?
                    parsedValue :
                    defaultBornChance * 100,
                  0,
                  100,
              ));
            }}
          />
        </Group>
        <Group>
          <NumberInput
            label={t('cave.birthLimit')}
            min={0}
            max={7}
            clampBehavior="strict"
            value={birthLimit}
            onChange={(value) => setBirthLimit(clamp(
                Number(value) || defaultBirthLimit,
                0,
                7,
            ))}
          />
          <NumberInput
            label={t('cave.deathLimit')}
            min={0}
            max={7}
            clampBehavior="strict"
            value={deathLimit}
            onChange={(value) => setDeathLimit(clamp(
                Number(value) || defaultDeathLimit,
                0,
                7,
            ))}
          />
        </Group>
        <Group>
          <NumberInput
            label={t('cave.stepDelayMs')}
            min={50}
            max={10000}
            clampBehavior="strict"
            value={stepDelayMs}
            onChange={(value) =>
              setStepDelayMs(clamp(
                  Number(value) || defaultDelay,
                  50,
                  10000,
              ))
            }
          />
        </Group>
        <Group>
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
        {!cave && hasTriedGenerate && (
          <Text c="dimmed" role="status">
            {t('cave.notGenerated')}
          </Text>
        )}
        <Cave cave={cave} />
      </Stack>
    </Container>
  );
}

export default CavePage;
