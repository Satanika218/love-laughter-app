import React from 'react';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@store/index';
import RootNavigator from '@navigation/RootNavigator';
import { colors } from '@theme/colors';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <StatusBar barStyle="light-content" backgroundColor={colors.midnight} />
        <RootNavigator />
      </PersistGate>
    </Provider>
  );
};

export default App;

