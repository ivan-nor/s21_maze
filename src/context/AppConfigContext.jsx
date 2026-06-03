import {createContext, useContext} from 'react';

const appConfig = {
  maze: {
    defaultSize: 10,
    minSize: 2,
    maxSize: 50,
  },
  cave: {
    defaultSize: 30,
    minSize: 2,
    maxSize: 50,
    defaultBornChance: 0.4,
    defaultBirthLimit: 5,
    defaultDeathLimit: 2,
    defaultDelay: 500,
  },
  colors: {
    background: {
      light: '#fff',
      dark: '#1a1b1e',
    },
    walls: {
      light: '#111',
      dark: '#fff',
    },
    solution: 'green',
    markers: {
      start: '#2f9e44',
      finish: '#e03131',
    },
    hover: {
      inner: {
        light: 'rgba(0, 0, 0, 0.18)',
        dark: 'rgba(255, 255, 255, 0.22)',
      },
      outer: {
        light: 'rgba(0, 0, 0, 0)',
        dark: 'rgba(255, 255, 255, 0)',
      },
    },
  },
  canvas: {
    size: 500,
  },
};

const AppConfigContext = createContext(appConfig);

export function AppConfigProvider({children}) {
  return (
    <AppConfigContext.Provider value={appConfig}>
      {children}
    </AppConfigContext.Provider>
  );
}

export function useAppConfig() {
  return useContext(AppConfigContext);
}
