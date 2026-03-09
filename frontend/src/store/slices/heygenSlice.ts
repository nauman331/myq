import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Room, RoomEvent, Track } from 'livekit-client';
import { AudioSession } from '@livekit/react-native';
import { apiURL, avatarID, femaleavatarID } from '../../utils/exports';
import '../../utils/polyfills';
import type { RootState } from '../store';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

interface HeygenState {
  sessionId: string | null;
  hasVideoTrack: boolean;
  isConnected: boolean;
  isAvatarSpeaking: boolean;
  canUserSpeak: boolean;
  error: string | null;
  isLoading: boolean;
  dynamicText: string | null;
}

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const BACKEND_HEYGEN = `${apiURL}/api/v1/heygen`;

/* -------------------------------------------------------------------------- */
/*                               Initial State                                */
/* -------------------------------------------------------------------------- */

const initialState: HeygenState = {
  sessionId: null,
  hasVideoTrack: false,
  isConnected: false,
  isAvatarSpeaking: false,
  canUserSpeak: false,
  error: null,
  isLoading: false,
  dynamicText: null,
};

/* -------------------------------------------------------------------------- */
/*                              Runtime References                            */
/* -------------------------------------------------------------------------- */

let roomRef: Room | null = null;
let videoTrackRef: unknown | null = null; // LiveKit object intentionally NOT typed
let accessTokenRef: string | null = null;
let urlRef: string | null = null;
let speakingTimeoutRef: ReturnType<typeof setTimeout> | null = null;

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

const sleep = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

const backendHeygenFetch = async <T = any>(
  path: string,
  token: string | null,
  options?: RequestInit,
): Promise<T> => {
  const res = await fetch(`${BACKEND_HEYGEN}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options?.headers || {}),
    },
  });

  const data = await res.json();

  if (!res.ok || data?.code !== 100) {
    throw new Error(data?.message || 'HeyGen proxy error');
  }

  return data;
};

const cleanupLiveKitRoom = (): void => {
  try {
    if (roomRef) {
      roomRef.removeAllListeners();
      roomRef.disconnect();
    }
  } catch (_) {}

  roomRef = null;
  videoTrackRef = null;
};

/* -------------------------------------------------------------------------- */
/*                                Async Thunks                                */
/* -------------------------------------------------------------------------- */

/**
 * 🔐 Safe public initializer
 */
// Accept selectedCoach as argument
export const initializeHeygenSession = createAsyncThunk<
  void,
  string | undefined
>('heygen/initializeSession', async (selectedCoach, { dispatch }) => {
  await dispatch(forceCloseAllSessions()).unwrap();
  AudioSession.startAudioSession();
  await dispatch(createAvatarSession(selectedCoach)).unwrap();
});

/**
 * 🚨 Kill all existing HeyGen sessions
 */
export const forceCloseAllSessions = createAsyncThunk<void, void>(
  'heygen/forceCloseAllSessions',
  async (_, { getState }) => {
    try {
      const token = (getState() as RootState).auth.token;
      const res = await backendHeygenFetch<any>('/sessions/list', token, {
        method: 'GET',
      });

      const sessions = res?.data?.sessions || [];

      for (const session of sessions) {
        if (session.status !== 'closed') {
          try {
            await backendHeygenFetch('/sessions/stop', token, {
              method: 'POST',
              body: JSON.stringify({ session_id: session.session_id }),
            });
          } catch (_) {}
        }
      }

      if (sessions.length > 0) await sleep(2500);
    } catch (err) {
      console.error('[heygenSlice] forceCloseAllSessions:', err);
    }
  },
);

/**
 * 🎥 Create avatar streaming session (auto retries on concurrency)
 */

export const createAvatarSession: any = createAsyncThunk<
  string,
  string | undefined,
  { rejectValue: string }
>(
  'heygen/createAvatarSession',
  async (selectedCoach, { dispatch, rejectWithValue, getState }) => {
    try {
      cleanupLiveKitRoom();

      // Choose avatar by selectedCoach
      let chosenAvatarId = avatarID;
      if (selectedCoach && selectedCoach.toLowerCase() === 'female') {
        chosenAvatarId = femaleavatarID;
      }

      const token = (getState() as RootState).auth.token;

      const res = await backendHeygenFetch<any>('/sessions/new', token, {
        method: 'POST',
        body: JSON.stringify({
          avatar_id: chosenAvatarId,
          quality: 'high',
          voice: { rate: 1 },
          video_encoding: 'VP8',
          disable_idle_timeout: false,
          version: 'v2',
          stt_settings: { provider: 'deepgram', confidence: 0.55 },
          activity_idle_timeout: 120,
        }),
      });

      const { session_id, access_token, url } = res.data;

      accessTokenRef = access_token;
      urlRef = url;

      await dispatch(startAvatarSession({ session_id, token })).unwrap();
      await dispatch(
        connectToLiveKit({ url, token: access_token, session_id }),
      ).unwrap();

      return session_id;
    } catch (error: any) {
      const message = String(error?.message || '');

      // 🔁 Auto recovery on concurrency limit
      if (message.toLowerCase().includes('concurrent')) {
        console.warn('[heygenSlice] Concurrent limit hit — retrying...');
        await dispatch(forceCloseAllSessions()).unwrap();
        await sleep(3000);
        return await dispatch(createAvatarSession(selectedCoach)).unwrap();
      }

      console.error('[heygenSlice] createAvatarSession:', error);
      return rejectWithValue(message || 'Failed to create HeyGen session');
    }
  },
);

/**
 * ▶️ Start avatar speech stream
 */
export const startAvatarSession = createAsyncThunk<
  void,
  { session_id: string; token: string | null }
>(
  'heygen/startAvatarSession',
  async ({ session_id, token }) => {
    try {
      await backendHeygenFetch('/sessions/start', token, {
        method: 'POST',
        body: JSON.stringify({
          session_id,
          avatar_id: avatarID,
          script: {
            type: 'text',
            text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game.",
          },
        }),
      });
    } catch (error) {
      console.error('[heygenSlice] startAvatarSession:', error);
    }
  },
);

/**
 * 🔌 Connect to LiveKit
 */
export const connectToLiveKit = createAsyncThunk<
  void,
  { url: string; token: string; session_id: string }
>(
  'heygen/connectToLiveKit',
  async ({ url, token, session_id }, { dispatch }) => {
    try {
      cleanupLiveKitRoom();

      const room = new Room({ adaptiveStream: true, dynacast: true });
      roomRef = room;

      room.on(RoomEvent.Connected, () => {
        dispatch(setIsConnected(true));
        setTimeout(() => {
          dispatch(sendInitialGreeting(session_id));
        }, 1500);
      });

      room.on(RoomEvent.Disconnected, () => {
        dispatch(setIsConnected(false));
        dispatch(setHasVideoTrack(false));
        videoTrackRef = null;
      });

      room.on(RoomEvent.TrackSubscribed, track => {
        if (track.kind === Track.Kind.Video) {
          videoTrackRef = track;
          dispatch(setHasVideoTrack(true));
        }
      });

      room.on(RoomEvent.TrackUnsubscribed, track => {
        if (track.kind === Track.Kind.Video) {
          videoTrackRef = null;
          dispatch(setHasVideoTrack(false));
        }
      });

      await room.connect(url, token, { autoSubscribe: true });
    } catch (error) {
      console.error('[heygenSlice] connectToLiveKit:', error);
      dispatch(setIsConnected(false));
      throw error;
    }
  },
);

/**
 * 👋 Initial greeting
 */
export const sendInitialGreeting = createAsyncThunk<void, string>(
  'heygen/sendInitialGreeting',
  async (session_id: string, { getState, dispatch }) => {
    try {
      if (speakingTimeoutRef) clearTimeout(speakingTimeoutRef);

      dispatch(setIsAvatarSpeaking(true));
      dispatch(setCanUserSpeak(false));

      const state = getState() as RootState;
      const token = state.auth.token;
      const text =
        state.heygen.dynamicText ||
        "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game. Please say 'open camera' or 'I am ready' to start recording when you are ready.";

      await backendHeygenFetch('/sessions/task', token, {
        method: 'POST',
        body: JSON.stringify({ session_id, text }),
      });

      const words = text.trim().split(/\s+/).length;
      const estimatedMs = Math.max(2500, (words / 150) * 60 * 1000);

      speakingTimeoutRef = setTimeout(() => {
        dispatch(setIsAvatarSpeaking(false));
        dispatch(setCanUserSpeak(true));
      }, estimatedMs + 500);
    } catch (error) {
      console.error('[heygenSlice] sendInitialGreeting:', error);
      dispatch(setIsAvatarSpeaking(false));
      dispatch(setCanUserSpeak(true));
    }
  },
);

/**
 * 💬 Send user text
 */
export const sendTextToAvatarSession = createAsyncThunk<void, string>(
  'heygen/sendTextToAvatarSession',
  async (text: string, { getState, dispatch }) => {
    const state = getState() as RootState;
    const { sessionId } = state.heygen;
    if (!sessionId) return;

    try {
      if (speakingTimeoutRef) clearTimeout(speakingTimeoutRef);

      dispatch(setIsAvatarSpeaking(true));
      dispatch(setCanUserSpeak(false));

      await backendHeygenFetch('/sessions/task', state.auth.token, {
        method: 'POST',
        body: JSON.stringify({ session_id: sessionId, text }),
      });

      const words = text.trim().split(/\s+/).length;
      const estimatedMs = Math.max(2000, (words / 150) * 60 * 1000);

      speakingTimeoutRef = setTimeout(() => {
        dispatch(setIsAvatarSpeaking(false));
        dispatch(setCanUserSpeak(true));
      }, estimatedMs + 500);
    } catch (error) {
      console.error('[heygenSlice] sendTextToAvatarSession:', error);
      dispatch(setIsAvatarSpeaking(false));
      dispatch(setCanUserSpeak(true));
    }
  },
);

/**
 * ❌ Stop avatar session
 */
export const stopHeygenSession = createAsyncThunk<void, void>(
  'heygen/stopHeygenSession',
  async (_, { getState }) => {
    const state = getState() as RootState;
    const { sessionId } = state.heygen;
    if (!sessionId) return;

    try {
      await backendHeygenFetch('/sessions/stop', state.auth.token, {
        method: 'POST',
        body: JSON.stringify({ session_id: sessionId }),
      });
    } catch (_) {}

    cleanupLiveKitRoom();
  },
);

/* -------------------------------------------------------------------------- */
/*                                   Slice                                    */
/* -------------------------------------------------------------------------- */

const heygenSlice = createSlice({
  name: 'heygen',
  initialState,
  reducers: {
    setSessionId(state, action: PayloadAction<string | null>) {
      state.sessionId = action.payload;
    },
    setHasVideoTrack(state, action: PayloadAction<boolean>) {
      state.hasVideoTrack = action.payload;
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
    setDynamicText(state, action: PayloadAction<string | null>) {
      state.dynamicText = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    resetHeygenState() {
      cleanupLiveKitRoom();
      return initialState;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(createAvatarSession.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createAvatarSession.fulfilled, (state, action) => {
        state.isLoading = false;
        state.sessionId = action.payload;
      })
      .addCase(createAvatarSession.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to create avatar session';
      })
      .addCase(stopHeygenSession.fulfilled, state => {
        Object.assign(state, initialState);
      });
  },
});

/* -------------------------------------------------------------------------- */
/*                                   Exports                                  */
/* -------------------------------------------------------------------------- */

export const {
  setSessionId,
  setHasVideoTrack,
  setIsConnected,
  setIsAvatarSpeaking,
  setCanUserSpeak,
  setDynamicText,
  setError,
  resetHeygenState,
} = heygenSlice.actions;

export default heygenSlice.reducer;

/* -------------------------------------------------------------------------- */
/*                         Optional Runtime Accessors                          */
/* -------------------------------------------------------------------------- */

// Use this in your UI when you need the actual LiveKit video track
export const getLiveKitVideoTrack = (): unknown | null => videoTrackRef;
