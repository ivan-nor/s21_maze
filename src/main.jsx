import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter} from 'react-router-dom';
import {createTheme, MantineProvider} from '@mantine/core';
import '@mantine/core/styles.css';
import './i18n';
import App from './App.jsx';
import {AppConfigProvider} from './context/AppConfigContext';

const theme = createTheme({
  components: {
    Container: {
      defaultProps: {
        px: {base: 'md', sm: 0},
      },
    },
    Button: {
      styles: {
        root: {
          flexShrink: 0,
        },
        label: {
          whiteSpace: 'normal',
          textAlign: 'center',
        },
      },
    },
  },
});

createRoot(document.getElementById('root')).render(
    <StrictMode>
      <MantineProvider theme={theme}>
        <AppConfigProvider>
          <HashRouter>
            <App />
          </HashRouter>
        </AppConfigProvider>
      </MantineProvider>
    </StrictMode>,
);
