import { View, Text } from 'react-native';
import React from 'react';
import { Camera, useCameraDevice } from 'react-native-vision-camera';

const CameraScreen = () => {
  const device = useCameraDevice('back');

  if (device == null) return <Text>No Camera Available</Text>;
  return <Camera className="absolute-fill" device={device} isActive={true} />;
};

export default CameraScreen;
