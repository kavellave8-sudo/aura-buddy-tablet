# A.U.R.A BUDDY - AI Companion for Tablet

Welcome to **A.U.R.A** (Adaptive Universal Response Assistant) - your intelligent companion designed for tablet devices with a sleek Matrix-inspired interface.

## 🎯 Features

- **Matrix UI Theme**: Dark, futuristic interface with animated rain effect
- **Chat Interface**: Smooth message display with user and AI responses
- **Voice Input**: Tap the voice button to interact hands-free
- **Real-time Messaging**: Instant message updates and AI responses
- **Responsive Design**: Optimized for tablet screens
- **Animated Effects**: Pulsing voice button and Matrix rain background

## 📱 Technologies

- **React Native**: Cross-platform mobile development
- **Animated API**: Smooth animations and transitions
- **AsyncStorage**: Local data persistence
- **Voice Recognition**: Built-in voice input support

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- React Native CLI
- Android Studio / Xcode (for emulators or device testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kavellave8-sudo/aura-buddy-tablet.git
   cd aura-buddy-tablet
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install pods (iOS only)**
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

**Start dev server:**
```bash
npm start
```

## 📁 Project Structure

```
aura-buddy-tablet/
├── App.js                          # Main app component
├── src/
│   ├── components/
│   │   ├── MatrixUI.js            # Matrix rain effect background
│   │   ├── ChatInterface.js       # Chat UI and message display
│   │   └── VoiceButton.js         # Voice input button
│   └── styles/
│       └── theme.js               # Color scheme and design tokens
├── package.json                    # Dependencies and scripts
└── README.md                       # Documentation
```

## 🎨 Theme Colors

The app uses a Matrix-inspired color palette:

- **Primary**: `#00ff00` (Matrix Green)
- **Accent**: `#00cc00` (Lighter Green)
- **Background**: `#0a0e27` (Dark Space)
- **Text**: Matrix Green shades
- **Error**: `#ff0000` (Red)
- **Success**: `#00ff00` (Green)

## 💬 Chat Features

### Message Types
- **User Messages**: Displayed on the right with dark green background
- **AI Responses**: Displayed on the left with lighter styling
- **Timestamps**: Each message includes precise timing

### Input Methods
- **Text Input**: Type your message in the input field
- **Voice Input**: Tap the microphone button to record

## 🎤 Voice Features

The VoiceButton component provides:
- Tap to start/stop listening
- Visual pulsing indicator
- Waveform animation during listening
- Simulated speech recognition (ready for integration)

## 🔄 Message Flow

1. User enters text or voice input
2. Message appears in chat with timestamp
3. Loading indicator shows AI is processing
4. AI response appears in chat after ~1.5 seconds
5. Continue conversation naturally

## 🛠️ Development

### Available Scripts

```bash
npm run android          # Build and run on Android
npm run ios            # Build and run on iOS
npm start              # Start development server
npm run test           # Run tests
npm run lint           # Run ESLint
npm run build:android  # Build release APK
npm run build:ios      # Build release IPA
```

### Environment Setup

Create a `.env` file for configuration:
```
REACT_APP_API_URL=your_api_endpoint
REACT_APP_AI_MODEL=your_model_id
```

## 🤖 AI Integration

Currently, the app simulates AI responses. To integrate a real AI service:

1. Replace the simulated responses in `App.js`
2. Connect to your AI API (OpenAI, Hugging Face, etc.)
3. Handle async API calls in `handleSendMessage`

Example integration:
```javascript
const aiResponse = await fetchAIResponse(text);
```

## 📝 Customization

### Theme Customization

Edit `src/styles/theme.js` to customize:
- Colors
- Spacing
- Typography
- Shadows
- Border radius

### Chat Styling

Modify `src/components/ChatInterface.js` styles for:
- Message bubble appearance
- Input field styling
- Loading states

## 🐛 Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### Dependency Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Android Build Issues
```bash
cd android && ./gradlew clean && cd ..
npm run android
```

## 📦 Dependencies

### Runtime
- `react-native` - Core framework
- `@react-native-voice/voice` - Voice recognition
- `@react-native-async-storage/async-storage` - Local storage
- `axios` - HTTP client for API calls
- `react-native-reanimated` - Advanced animations

### Development
- `babel` - JavaScript transpiler
- `eslint` - Code linting
- `jest` - Testing framework

## 🔒 Security

- No sensitive data is stored in plain text
- Voice data is processed locally when possible
- Secure API communication recommended for production

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Author

**kavellave8-sudo**
- GitHub: [@kavellave8-sudo](https://github.com/kavellave8-sudo)

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📮 Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the maintainer.

---

**Last Updated**: August 25, 2026  
**Version**: 1.0.0  
**Status**: Active Development 🚀
