import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Video from 'react-native-video';
import { heygenAPIkey } from '../utils/exports';

const BASE_URL = 'https://api.heygen.com';

type CreateVideoResponse = {
  data: {
    video_id: string;
  };
};

type VideoStatusResponse = {
  data: {
    status: 'pending' | 'processing' | 'completed' | 'failed';
    video_url?: string;
  };
};

const POLLING_INTERVAL = 5000;

const HeygenTextToVideo: React.FC = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearPolling = () => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearPolling();
  }, []);

  const createVideo = async () => {
    if (!text.trim()) {
      Alert.alert('Validation', 'Please enter some text');
      return;
    }

    try {
      setLoading(true);
      setVideoUrl(null);

      const response = await fetch(`${BASE_URL}/v2/video/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Api-Key': heygenAPIkey,
        },
        body: JSON.stringify({
          video_inputs: [
            {
              character: {
                type: 'avatar',
                avatar_id: 'Lisa_public',
              },
              voice: {
                type: 'text',
                input_text: text,
                voice_id: 'ydpaLlup5FP73DE3Z3JJ',
              },
            },
          ],
        }),
      });

      const textResponse = await response.text();
      let result: CreateVideoResponse | null = null;
      try {
        result = JSON.parse(textResponse);
      } catch (parseErr) {
        console.error('Failed to parse response JSON:', textResponse);
        throw new Error('Invalid response from server');
      }

      console.log('API status:', response.status);
      console.log('API response:', result);

      if (!response.ok || !result?.data?.video_id) {
        Alert.alert(
          'API Error',
          `Status: ${response.status}\n${JSON.stringify(result)}`,
        );
        throw new Error('Video creation failed');
      }

      console.log('Video ID:', result.data.video_id);
      pollStatus(result.data.video_id);
    } catch (error) {
      setLoading(false);
      Alert.alert(
        'Error',
        `Failed to create video: ${error instanceof Error ? error.message : String(error)}`,
      );
      console.error('Create video error:', error);
    }
  };

  const pollStatus = (videoId: string) => {
    pollingRef.current = setInterval(async () => {
      try {
        const response = await fetch(
          `${BASE_URL}/v1/video_status.get?video_id=${videoId}`,
          {
            headers: {
              'X-Api-Key': heygenAPIkey,
            },
          },
        );

        const textResponse = await response.text();
        let result: VideoStatusResponse | null = null;
        try {
          result = JSON.parse(textResponse);
        } catch (parseErr) {
          console.error('Failed to parse status response JSON:', textResponse);
          throw new Error('Invalid status response from server');
        }

        console.log('Status API status:', response.status);
        console.log('Status API response:', result);

        if (result?.data.status === 'completed' && result.data.video_url) {
          clearPolling();
          setLoading(false);
          setVideoUrl(result.data.video_url);
          console.log('Video URL:', result.data.video_url);
        }

        if (result?.data.status === 'failed') {
          clearPolling();
          setLoading(false);
          Alert.alert('Error', 'Video generation failed');
        }
      } catch (error) {
        clearPolling();
        setLoading(false);
        Alert.alert(
          'Error',
          `Status check failed: ${error instanceof Error ? error.message : String(error)}`,
        );
        console.error('Status check error:', error);
      }
    }, POLLING_INTERVAL);
  };

  return (
    <View className="flex-1 p-4 bg-white">
      <Text className="text-xl font-bold mb-3 text-gray-900">
        HeyGen Text → Video
      </Text>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Enter your script..."
        multiline
        className="border border-gray-300 rounded-lg p-3 min-h-[100px] text-base text-gray-800 mb-2"
        textAlignVertical="top"
        placeholderTextColor="#9ca3af"
      />

      <TouchableOpacity
        className={`mt-4 bg-blue-600 py-3.5 rounded-lg items-center ${loading ? 'opacity-60' : ''}`}
        onPress={createVideo}
        disabled={loading}
        activeOpacity={0.85}
      >
        <Text className="text-white font-semibold text-base">
          {loading ? 'Generating...' : 'Generate Video'}
        </Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" className="mt-5" />}

      {videoUrl && (
        <View className="mt-6 h-[260px] bg-black rounded-xl overflow-hidden">
          <Video
            source={{ uri: videoUrl }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="contain"
            controls
          />
        </View>
      )}
    </View>
  );
};

export default HeygenTextToVideo;
