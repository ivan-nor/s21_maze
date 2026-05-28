import {Link, Route, Routes, useLocation} from 'react-router-dom';
import {AppShell, Button, Container, Group} from '@mantine/core';
import {useTranslation} from 'react-i18next';
import HomePage from './pages/HomePage';
import MazePage from './pages/MazePage';
import CavePage from './pages/CavePage';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const {pathname} = useLocation();
  const {t} = useTranslation();
  const showBackButton = pathname !== '/';

  return (
    <AppShell
      padding={0}
      style={{minHeight: '100dvh', display: 'flex', flexDirection: 'column'}}
    >
      <AppShell.Header withBorder={false} p={0} style={{position: 'static'}}>
        <Header />
      </AppShell.Header>
      <AppShell.Section component="main" grow p={0} style={{minHeight: 0}}>
        <Container size="xl" p={0}>
          <Group
            component="nav"
            justify="flex-end"
            mih={36}
            mx={{base: 'sm', sm: 'md'}}
            my={{base: 'xs', sm: 'sm'}}
          >
            <Button
              component={Link}
              to="/"
              variant="default"
              style={{visibility: showBackButton ? 'visible' : 'hidden'}}
              aria-hidden={!showBackButton}
              tabIndex={showBackButton ? 0 : -1}
            >
              {t('home.back')}
            </Button>
          </Group>
        </Container>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/maze" element={<MazePage />} />
          <Route path="/maze/generate" element={<MazePage />} />
          <Route path="/maze/load" element={<MazePage />} />
          <Route path="/cave" element={<CavePage />} />
        </Routes>
      </AppShell.Section>
      <AppShell.Footer withBorder={false} p={0} style={{position: 'static'}}>
        <Footer />
      </AppShell.Footer>
    </AppShell>
  );
}

export default App;
