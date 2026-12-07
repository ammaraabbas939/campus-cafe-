import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { colors } from '../constants/theme';

// Landing section: looping burger video with the cafe name on top.
export default function HeroBanner({ cafeName }) {
  const player = useVideoPlayer(require('../assets/videos/burger.mp4'), (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  useEffect(() => {
    player.play();
  }, [player]);

  return (
    <View style={styles.hero}>
      <View style={styles.videoFrame}>
        <VideoView
          player={player}
          style={styles.video}
          contentFit="cover"
          nativeControls={false}
        />
      </View>
      {/* dark layer so the text is easy to read over the video */}
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Text style={styles.eyebrow}>FRESH · HOT · FAST</Text>
        <Text style={styles.title}>{cafeName}</Text>
        <Text style={styles.tagline}>Crispy. Saucy. Stacked fresh.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 360,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    backgroundColor: colors.background,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  videoFrame: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(11,11,12,0.45)',
  },
  content: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 22,
  },
  eyebrow: {
    color: colors.accent,
    fontSize: 12,
    letterSpacing: 3,
    fontWeight: '700',
  },
  title: {
    color: colors.text,
    fontSize: 38,
    fontWeight: '800',
    marginTop: 4,
  },
  tagline: {
    color: colors.text,
    fontSize: 16,
    marginTop: 4,
  },
});
