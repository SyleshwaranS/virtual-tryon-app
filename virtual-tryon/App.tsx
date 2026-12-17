import React, { useCallback, useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import PhotoSourceScreen from './src/screens/PhotoSourceScreen';
import ConfirmScreen from './src/screens/ConfirmScreen';
import LoadingScreen from './src/screens/LoadingScreen';
import ResultScreen from './src/screens/ResultScreen';
import { Product, ScreenName } from './src/types';

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('home');
  const [product, setProduct] = useState<Product | null>(null);
  const [personUri, setPersonUri] = useState<string | null>(null);

  const goHome = useCallback(() => {
    setProduct(null);
    setPersonUri(null);
    setScreen('home');
  }, []);

  const handleLoadingDone = useCallback(() => setScreen('result'), []);

  // Android hardware back button follows the same flow as the on-screen buttons
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        switch (screen) {
          case 'home':
            return false; // let Android close the app
          case 'photoSource':
            setScreen('home');
            return true;
          case 'confirm':
            setScreen('photoSource');
            return true;
          case 'loading':
            return true; // ignore back while the demo is loading
          case 'result':
            goHome();
            return true;
          default:
            return false;
        }
      }
    );
    return () => subscription.remove();
  }, [screen, goHome]);

  const renderScreen = () => {
    switch (screen) {
      case 'photoSource':
        if (!product) break;
        return (
          <PhotoSourceScreen
            product={product}
            onPhotoSelected={(uri) => {
              setPersonUri(uri);
              setScreen('confirm');
            }}
            onBack={() => setScreen('home')}
          />
        );
      case 'confirm':
        if (!product || !personUri) break;
        return (
          <ConfirmScreen
            product={product}
            personUri={personUri}
            onGenerate={() => setScreen('loading')}
            onChangePhoto={() => setScreen('photoSource')}
            onChangeGarment={() => setScreen('home')}
          />
        );
      case 'loading':
        return <LoadingScreen onDone={handleLoadingDone} />;
      case 'result':
        if (!product || !personUri) break;
        return (
          <ResultScreen
            product={product}
            personUri={personUri}
            onTryAgain={() => {
              setPersonUri(null);
              setScreen('photoSource');
            }}
            onHome={goHome}
          />
        );
      default:
        break;
    }

    // Home screen (also the fallback if required data is missing)
    return (
      <HomeScreen
        selectedProduct={product}
        onSelectProduct={setProduct}
        onContinue={() => setScreen('photoSource')}
      />
    );
  };

  return (
    <>
      {renderScreen()}
      <StatusBar style="dark" />
    </>
  );
}