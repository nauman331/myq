import HeygenSpeak from '../../components/HeygenSpeak';
import React from 'react';

const SpeakScreen: React.FC = () => {
  return (
    <HeygenSpeak
      speakOnMount={true}
      text={
        "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game.Please say 'open camera' or 'I am ready' to start recording when you are ready."
      }
    />
  );
};

export default SpeakScreen;
