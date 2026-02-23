import HeygenSpeak from '../../components/HeygenSpeak';
import React from 'react';
import Header from '../../components/Header';

import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

const SpeakScreen: React.FC = () => {
  const { userdata } = useSelector((state: RootState) => state.auth) as any;
  return (
    <>
      <Header />
      <HeygenSpeak
        speakOnMount={true}
        text={`Hello and welcome to MyQ Golf Academy! 
I'm your personal AI golf coach, here to help you improve your swing, posture, and performance.

To get started, simply say "Open camera" or "I am ready". 
Once your camera opens, position your phone so your full body and club are visible, then take your shot naturally.

After recording, I will analyze your swing and give you instant professional feedback.

Whenever you're ready, just say "Open camera" and let's begin.`}
        selectedCoach={userdata?.selectedCoach}
      />
    </>
  );
};

export default SpeakScreen;
