import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter} from 'react-router-dom';
import {MantineProvider, localStorageColorSchemeManager} from '@mantine/core';
import '@mantine/core/styles.css';
import './i18n';
import App from './App.jsx';
import {AppConfigProvider} from './context/AppConfigContext';

const colorSchemeManager = localStorageColorSchemeManager({
  key: 'maze-color-scheme',
});

createRoot(document.getElementById('root')).render(
    <StrictMode>
      <MantineProvider
        colorSchemeManager={colorSchemeManager}
        defaultColorScheme="light"
      >
        <AppConfigProvider>
          <HashRouter>
            <App />
          </HashRouter>
        </AppConfigProvider>
      </MantineProvider>
    </StrictMode>,
);
