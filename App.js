import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import MatrixUI from './src/components/MatrixUI';
import ChatInterface from './src/components/ChatInterface';
import { theme } from './src/styles/theme';

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm A.U.R.A BUDDY, your AI companion. How can I help you today? 🤖",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (message) => {
    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages([...messages, userMessage]);
    setLoading(true);

    // Simulate AI response (will be replaced with actual AI backend)
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: `I received your message: "${message}". I'm processing your request... 🤔`,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setLoading(false);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <MatrixUI />
        <View style={styles.header}>
          <Text style={styles.title}>A.U.R.A BUDDY</Text>
          <Text style={styles.subtitle}>Your AI Companion</Text>
        </View>
        <ChatInterface messages={messages} onSendMessage={handleSendMessage} loading={loading} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  header: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0, 255, 0, 0.05)',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 12,
    color: theme.colors.accent,
    marginTop: 4,
  },
});
