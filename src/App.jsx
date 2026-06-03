import {Route, Routes} from 'react-router-dom';
import {AppShell} from '@mantine/core';
import HomePage from './pages/HomePage';
import MazePage from './pages/MazePage';
import CavePage from './pages/CavePage';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <AppShell
      style={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}
    >
      <AppShell.Header withBorder={false} p={0} style={{position: 'static'}}>
        <Header />
      </AppShell.Header>
      <main style={{flex: 1}}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/maze" element={<MazePage />} />
          <Route path="/maze/generate" element={<MazePage />} />
          <Route path="/maze/load" element={<MazePage />} />
          <Route path="/cave" element={<CavePage />} />
        </Routes>
      </main>
      <AppShell.Footer withBorder={false} p={0} style={{position: 'static'}}>
        <Footer />
      </AppShell.Footer>
    </AppShell>
  );
}

export default App;
