import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import { theme } from '../styles/theme';

export default function VoiceButton({ onVoiceInput, disabled = false }) {
  const [isListening, setIsListening] = useState(false);
  const [pulseAnim] = React.useState(new Animated.Value(1));

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const handleVoicePress = () => {
    if (disabled) return;

    setIsListening(!isListening);

    if (!isListening) {
      startPulseAnimation();
      // TODO: Integrate actual voice recognition service
      console.log('🎤 Voice recognition started...');
      
      // Simulate voice input after 3 seconds
      setTimeout(() => {
        setIsListening(false);
        pulseAnim.setValue(1);
        const mockVoiceInput = "Hello AURA, how are you?";
        onVoiceInput(mockVoiceInput);
      }, 3000);
    } else {
      pulseAnim.setValue(1);
      setIsListening(false);
      console.log('🎤 Voice recognition stopped');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.voiceButton,
          isListening && styles.voiceButtonActive,
          disabled && styles.voiceButtonDisabled,
        ]}
        onPress={handleVoicePress}
        disabled={disabled}
      >
        <Animated.View
          style={[
            styles.voiceIcon,
            {
              transform: [{ scale: isListening ? pulseAnim : 1 }],
            },
          ]}
        >
          <Text style={styles.micIcon}>🎤</Text>
        </Animated.View>
      </TouchableOpacity>

      {isListening && (
        <View style={styles.listeningIndicator}>
          <Text style={styles.listeningText}>Listening...</Text>
          <View style={styles.waveform}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Animated.View
                key={i}
                style={[
                  styles.waveBar,
                  {
                    height: 5 + Math.random() * 15,
                    backgroundColor: theme.colors.primary,
                  },
                ]}
              />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  voiceButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(0, 255, 0, 0.1)',
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  voiceButtonActive: {
    backgroundColor: 'rgba(0, 255, 0, 0.2)',
    borderColor: theme.colors.accent,
  },
  voiceButtonDisabled: {
    opacity: 0.5,
  },
  voiceIcon: {
    fontSize: 30,
  },
  micIcon: {
    fontSize: 32,
  },
  listeningIndicator: {
    marginTop: theme.spacing.md,
    alignItems: 'center',
  },
  listeningText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: theme.spacing.sm,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  waveBar: {
    width: 3,
    borderRadius: 1.5,
  },
});
