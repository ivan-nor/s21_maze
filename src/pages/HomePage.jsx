import {Button, Container, Group, Stack, Title} from '@mantine/core';
import {useNavigate} from 'react-router-dom';
import {useTranslation} from 'react-i18next';

function HomePage() {
  const {t} = useTranslation();
  const navigate = useNavigate();

  return (
    <Container size="xl" py={{base: 'md', sm: 'xl'}} px={0}>
      <Stack align="center" ta="center" gap={{base: 'sm', sm: 'md'}}>
        <Title order={1} fz={{base: 28, sm: 40}}>
          {t('home.title')}
        </Title>
        <Group gap="md" justify="center" w="100%" direction={{base: 'column', sm: 'row'}}>
          <Button w={{base: '100%', sm: 'auto'}} maw={320} onClick={() => navigate('/maze/generate')}>
            {t('home.maze')}
          </Button>
          <Button w={{base: '100%', sm: 'auto'}} maw={320} onClick={() => navigate('/cave')}>
            {t('home.cave')}
          </Button>
        </Group>
      </Stack>
    </Container>
  );
}

export default HomePage;
