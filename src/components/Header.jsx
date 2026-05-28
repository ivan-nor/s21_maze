import {ActionIcon, Anchor, Container, Group, Paper} from '@mantine/core';
import {useMantineColorScheme} from '@mantine/core';
import {Link} from 'react-router-dom';
import {useTranslation} from 'react-i18next';

function Header() {
  const {colorScheme, setColorScheme} = useMantineColorScheme();
  const {i18n, t} = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ru' ? 'en' : 'ru');
  };

  const toggleTheme = () => {
    setColorScheme(colorScheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Container component="div" size="xl" mt={0} px={0}>
      <Paper
        withBorder
        p="md"
        bg={colorScheme === 'dark' ? '#22252b' : 'gray.1'}
        styles={{
          root: {
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
          },
        }}
      >
        <Group justify="space-between" align="center" wrap="wrap" gap="sm">
          <Anchor
            component={Link}
            to="/"
            c="inherit"
            td="none"
            fw={700}
            fz={{base: 'md', sm: 'lg'}}
          >
            {t('home.title')}
          </Anchor>
          <Group gap="xs">
            <ActionIcon
              variant="light"
              size="lg"
              onClick={toggleLanguage}
              aria-label={t('header.toggleLanguage')}
            >
              🌐
            </ActionIcon>
            <ActionIcon
              variant="light"
              size="lg"
              onClick={toggleTheme}
              aria-label={t('header.toggleTheme')}
            >
              {colorScheme === 'dark' ? '☀️' : '🌙'}
            </ActionIcon>
          </Group>
        </Group>
      </Paper>
    </Container>
  );
}

export default Header;
