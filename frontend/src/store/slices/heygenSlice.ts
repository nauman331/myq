import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { Room, RoomEvent, Track } from 'livekit-client';
import { AudioSession } from '@livekit/react-native';
import { avatarID, heygenAPIkey } from '../../utils/exports';
import '../../utils/polyfills';

interface HeygenState {
  sessionId: string | null;
  videoTrackId: string | null; // Only store the track id (serializable)
  isConnected: boolean;
  isAvatarSpeaking: boolean;
  canUserSpeak: boolean;
  error: string | null;
  isLoading: boolean;
}

const initialState: HeygenState = {
  sessionId: null,
  videoTrackId: null,
  isConnected: false,
  isAvatarSpeaking: false,
  canUserSpeak: false,
  error: null,
  isLoading: false,
};

let roomRef: Room | null = null;
let videoTrackRef: Track | null = null; // Store the actual video track object outside Redux
let accessTokenRef: string | null = null;
let urlRef: string | null = null;

export const initializeHeygenSession = createAsyncThunk(
  'heygen/initializeSession',
  async (_, { dispatch }) => {
    await dispatch(getSessionListAndClose());
    AudioSession.startAudioSession();
    await dispatch(createAvatarSession());
  },
);

export const getSessionListAndClose = createAsyncThunk(
  'heygen/getSessionListAndClose',
  async () => {
    try {
      const response = await fetch(`https://api.heygen.com`, {
        method: 'GET',
        headers: { 'x-api-key': heygenAPIkey },
      });
      const data = await response.json();
      if (data.data?.sessions?.length > 0) {
        for (const session of data.data.sessions) {
          if (session.status !== 'closed') {
            await fetch(`https://api.heygen.com/v1/streaming.stop`, {
              method: 'POST',
              headers: {
                'x-api-key': heygenAPIkey,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ session_id: session.session_id }),
            });
          }
        }
        await new Promise(resolve => setTimeout(resolve, 3000));
      }
    } catch (error) {
      console.error('[heygenSlice] getSessionListAndClose error:', error);
    }
  },
);

export const createAvatarSession = createAsyncThunk(
  'heygen/createAvatarSession',
  async (_, { dispatch }) => {
    try {
      const createResponse = await fetch(
        `https://api.heygen.com/v1/streaming.new`,
        {
          method: 'POST',
          headers: {
            accept: 'application/json',
            'x-api-key': heygenAPIkey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            quality: 'high',
            voice: { rate: 1 },
            video_encoding: 'VP8',
            disable_idle_timeout: false,
            version: 'v2',
            stt_settings: { provider: 'deepgram', confidence: 0.55 },
            activity_idle_timeout: 120,
          }),
        },
      );
      const createData = await createResponse.json();
      if (createData.code !== 100 || !createData.data) {
        throw new Error(`Failed to create session: ${createData.message}`);
      }
      const { session_id, access_token, url } = createData.data;
      accessTokenRef = access_token;
      urlRef = url;
      await dispatch(startAvatarSession(session_id));
      await dispatch(
        connectToLiveKit({ url, token: access_token, session_id }),
      );
      return session_id;
    } catch (error: any) {
      console.error('[heygenSlice] createAvatarSession error:', error);
      throw error;
    }
  },
);

export const startAvatarSession = createAsyncThunk(
  'heygen/startAvatarSession',
  async (session_id: string) => {
    try {
      await fetch(`https://api.heygen.com/v1/streaming.start`, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'x-api-key': heygenAPIkey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: session_id,
          avatar_id: avatarID,
          script: {
            type: 'text',
            text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game.",
          },
        }),
      });
    } catch (error) {
      console.error('[heygenSlice] startAvatarSession error:', error);
    }
  },
);

export const connectToLiveKit = createAsyncThunk(
  'heygen/connectToLiveKit',
  async (
    {
      url,
      token,
      session_id,
    }: { url: string; token: string; session_id: string },
    { dispatch },
  ) => {
    return new Promise<void>((resolve, reject) => {
      try {
        const room = new Room({ adaptiveStream: true, dynacast: true });
        roomRef = room;
        room.on(RoomEvent.Connected, () => {
          dispatch(setIsConnected(true));
          setTimeout(() => {
            dispatch(sendInitialGreeting(session_id));
          }, 2000);
        });
        room.on(RoomEvent.Disconnected, () => {
          dispatch(setIsConnected(false));
          dispatch(setVideoTrackId(null));
          videoTrackRef = null;
        });
        room.on(
          RoomEvent.TrackSubscribed,
          (track, publication, participant) => {
            if (track.kind === Track.Kind.Video) {
              videoTrackRef = track;
              dispatch(setVideoTrackId(track.sid ?? null));
            }
          },
        );
        room.on(RoomEvent.TrackUnsubscribed, track => {
          if (track.kind === Track.Kind.Video) {
            videoTrackRef = null;
            dispatch(setVideoTrackId(null));
          }
        });
        room.connect(url, token, { autoSubscribe: true }).then(() => resolve());
      } catch (error) {
        console.error('[heygenSlice] connectToLiveKit error:', error);
        dispatch(setIsConnected(false));
        reject(error);
      }
    });
  },
);

export const sendInitialGreeting = createAsyncThunk(
  'heygen/sendInitialGreeting',
  async (session_id: string, { getState, dispatch }) => {
    try {
      dispatch(setIsAvatarSpeaking(true));
      const text =
        (getState() as any).heygen.dynamicText ||
        "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game. Please say 'open camera' or 'I am ready' to start recording when you are ready.";
      await fetch(`https://api.heygen.com/v1/streaming.task`, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'x-api-key': heygenAPIkey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: session_id,
          text: text,
        }),
      });
      const words = text.split(' ').length;
      const estimatedDuration = (words / 150) * 60 * 1000;
      setTimeout(() => {
        dispatch(setIsAvatarSpeaking(false));
        dispatch(setCanUserSpeak(true));
      }, estimatedDuration + 1000);
    } catch (error) {
      console.error('[heygenSlice] sendInitialGreeting error:', error);
      dispatch(setIsAvatarSpeaking(false));
    }
  },
);

export const sendTextToAvatarSession = createAsyncThunk(
  'heygen/sendTextToAvatarSession',
  async (text: string, { getState, dispatch }) => {
    const sessionId = (getState() as any).heygen.sessionId;
    if (!sessionId) return;
    try {
      dispatch(setIsAvatarSpeaking(true));
      dispatch(setCanUserSpeak(false));
      await fetch(`https://api.heygen.com/v1/streaming.task`, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'x-api-key': heygenAPIkey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: sessionId,
          text,
        }),
      });
      const words = text.split(' ').length;
      const estimatedDuration = (words / 150) * 60 * 1000;
      setTimeout(() => {
        dispatch(setIsAvatarSpeaking(false));
        dispatch(setCanUserSpeak(true));
      }, estimatedDuration + 1000);
    } catch (error) {
      console.error('[heygenSlice] sendTextToAvatarSession error:', error);
      dispatch(setIsAvatarSpeaking(false));
      dispatch(setCanUserSpeak(true));
    }
  },
);

const heygenSlice = createSlice({
  name: 'heygen',
  initialState,
  reducers: {
    setSessionId(state, action: PayloadAction<string | null>) {
      state.sessionId = action.payload;
    },
    setVideoTrackId(state, action: PayloadAction<string | null>) {
      state.videoTrackId = action.payload;
    },
    setIsConnected(state, action: PayloadAction<boolean>) {
      state.isConnected = action.payload;
    },
    setIsAvatarSpeaking(state, action: PayloadAction<boolean>) {
      state.isAvatarSpeaking = action.payload;
    },
    setCanUserSpeak(state, action: PayloadAction<boolean>) {
      state.canUserSpeak = action.payload;
    },
    setDynamicText(state, action: PayloadAction<string>) {
      (state as any).dynamicText = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      console.error('[heygenSlice] setError:', action.payload);
      state.error = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(createAvatarSession.pending, state => {
        state.isLoading = true;
      })
      .addCase(createAvatarSession.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) state.sessionId = action.payload;
      })
      .addCase(createAvatarSession.rejected, state => {
        state.isLoading = false;
      });
  },
});

export const {
  setSessionId,
  setVideoTrackId,
  setIsConnected,
  setIsAvatarSpeaking,
  setCanUserSpeak,
  setDynamicText,
  setError,
} = heygenSlice.actions;

export default heygenSlice.reducer;
