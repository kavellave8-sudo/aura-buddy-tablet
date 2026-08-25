import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { theme } from '../styles/theme';

const { width, height } = Dimensions.get('window');

export default function MatrixUI() {
  const columns = Math.ceil(width / 20);
  const animatedValues = useRef(
    Array.from({ length: columns }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const startAnimations = () => {
      animatedValues.forEach((animValue, index) => {
        Animated.loop(
          Animated.sequence([
            Animated.delay(Math.random() * 2000),
            Animated.timing(animValue, {
              toValue: height,
              duration: 3000 + Math.random() * 2000,
              useNativeDriver: true,
            }),
          ])
        ).start();
      });
    };

    startAnimations();

    return () => {
      animatedValues.forEach((val) => val.setValue(0));
    };
  }, [animatedValues]);

  const matrixChars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

  return (
    <View style={styles.container}>
      {/* Background */}
      <View style={styles.background} />

      {/* Matrix Rain Effect */}
      {animatedValues.map((animValue, index) => (
        <Animated.View
          key={index}
          style={[
            styles.matrixColumn,
            {
              left: index * 20,
              transform: [{ translateY: animValue }],
            },
          ]}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.matrixChar,
                {
                  opacity: 1 - i / 20,
                },
              ]}
            >
              <View
                style={{
                  width: 16,
                  height: 16,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                {/* Character representation */}
                <View
                  style={{
                    width: 2,
                    height: 2,
                    backgroundColor: theme.colors.primary,
                    borderRadius: 1,
                  }}
                />
              </View>
            </View>
          ))}
        </Animated.View>
      ))}

      {/* Overlay grid */}
      <View style={styles.gridOverlay} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.background,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.background,
  },
  matrixColumn: {
    position: 'absolute',
    width: 20,
    height: height,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  matrixChar: {
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderTopColor: 'rgba(0, 255, 0, 0.03)',
    borderLeftColor: 'rgba(0, 255, 0, 0.03)',
  },
});
