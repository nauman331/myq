/**
 * @format
 */

// Polyfills must load before anything else that may rely on browser globals
import './src/utils/polyfills';
// Register LiveKit React Native globals
import { registerGlobals } from '@livekit/react-native';
registerGlobals();

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
