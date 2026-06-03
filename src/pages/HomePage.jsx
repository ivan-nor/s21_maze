import {Button, Container, Group, Stack, Title} from '@mantine/core';
import {useNavigate} from 'react-router-dom';
import {useTranslation} from 'react-i18next';

function HomePage() {
  const {t} = useTranslation();
  const navigate = useNavigate();

  return (
    <Container size="xl" py="xl">
      <Stack align="center" ta="center">
        <Title>{t('home.title')}</Title>
        <Group gap="md" justify="center" wrap="wrap">
          <Button onClick={() => navigate('/maze/generate')}>
            {t('home.maze')}
          </Button>
          <Button onClick={() => navigate('/cave')}>
            {t('home.cave')}
          </Button>
        </Group>
      </Stack>
    </Container>
  );
}

export default HomePage;
