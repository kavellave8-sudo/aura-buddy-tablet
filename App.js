import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import MatrixUI from './src/components/MatrixUI';
import ChatInterface from './src/components/ChatInterface';
import VoiceButton from './src/components/VoiceButton';
import { theme } from './src/styles/theme';

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Greetings! I am A.U.R.A, your AI companion. How can I assist you today?',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messageIdRef = useRef(2);

  const handleSendMessage = async (text) => {
    // Add user message
    const userMessage = {
      id: messageIdRef.current++,
      text,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    // Simulate AI response delay
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate AI response
      const aiResponses = [
        `That's an interesting thought! Let me analyze: "${text}". I find this quite fascinating from multiple perspectives.`,
        `I understand your point about "${text}". In my analysis, there are several key factors to consider here.`,
        `Excellent question! Regarding "${text}", I believe the most comprehensive approach would be to examine it from various angles.`,
        `That's a great topic! "${text}" reminds me of several important concepts I should elaborate on.`,
      ];

      const randomResponse =
        aiResponses[Math.floor(Math.random() * aiResponses.length)];

      const aiMessage = {
        id: messageIdRef.current++,
        text: randomResponse,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      Alert.alert('Error', 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = (voiceText) => {
    handleSendMessage(voiceText);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.background}
      />

      {/* Matrix Background Effect */}
      <MatrixUI />

      {/* Main Content */}
      <View style={styles.content}>
        {/* Chat Interface */}
        <ChatInterface
          messages={messages}
          onSendMessage={handleSendMessage}
          loading={loading}
        />

        {/* Voice Button */}
        <VoiceButton
          onVoiceInput={handleVoiceInput}
          disabled={loading}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
});
