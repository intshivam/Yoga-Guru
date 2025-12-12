# Yoga Guru - Expo React Native

A React Native/Expo implementation of the Flutter Yoga Guru app for pose detection and yoga practice guidance.

## Features

### 🏠 Home Screen
- Welcome message with user display name
- Three difficulty-based pose categories:
  - **Beginner** (Green): 6 poses including Trikonasana, Vrikshasana, etc.
  - **Intermediate** (Blue): 5 poses including Dhanurasana, Ustrasana, etc.
  - **Advanced** (Purple): 3 poses including Bakasana, Mayurasana, etc.
- Navigation to pose carousel with custom scale transitions

### 🎯 Poses Screen
- Swipeable pose carousel using react-native-swiper
- Pagination dots showing current position
- Touch-to-select poses for inference
- Custom navigation transitions matching Flutter's ScaleRoute

### 📸 Inference Screen
- Camera integration for real-time pose detection
- Accuracy tracking with progress visualization
- Model metadata display
- Start/Stop inference controls
- Completion feedback with alerts

### 👤 Profile Screen
- Hero avatar with circular progress indicator
- Editable display name with inline editing
- Level progression (40) with circular progress
- Streak tracking (30 days)
- Floating Action Button for edit/save mode toggle
- Image picker integration for profile photo updates

## Technical Implementation

### Navigation & Transitions
- **React Navigation 6+** with custom interpolators
- **Scale Transition**: Mimics Flutter's ScaleRoute (0.8 → 1.0 scale)
- **Size Transition**: Mimics Flutter's SizeRoute (0.5 → 1.0 scaleX/Y)
- Consistent dark theme across all screens

### Dependencies
- `expo`: ~54.0.27
- `react-native`: 0.81.5
- `react-native-swiper`: Pose carousel
- `@react-navigation/native`: Navigation framework
- `expo-camera`: Camera functionality
- `expo-image-picker`: Profile image selection
- `react-native-circular-progress`: Level indicator

### Architecture
- **TypeScript** for type safety
- **Component-based** architecture
- **Props interfaces** for type safety
- **Custom hooks** for state management
- **Async/await** for async operations

## Assets
All pose images and assets are included from the original Flutter app:
- 14 yoga pose illustrations in `assets/poses/`
- Profile placeholder image
- Dark theme optimized design

## Navigation Flow
```
Home → Poses (scale transition) → Inference (size transition)
  ↑                                                      ↓
  ←←←← Profile (direct navigation) ←←←←←←←←←←←←←←←←←←←←←←
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npx expo start
   ```

3. **Run on platform:**
   ```bash
   npx expo start --android    # Android
   npx expo start --ios        # iOS (requires Mac)
   npx expo start --web        # Web browser
   ```

## Development

The app is built with modern React Native practices:
- Functional components with hooks
- TypeScript for development safety
- Consistent styling with StyleSheet
- Error handling and loading states
- Responsive design considerations

## Custom Transitions

The app includes custom navigation transitions that match the Flutter original:

- **Scale Transition**: Smooth scaling animation (0.8 → 1.0) for pose selection
- **Size Transition**: Scaling in both dimensions (0.5 → 1.0) for inference view
- **Opacity Fading**: Coordinated opacity changes during transitions

These provide a consistent user experience that feels natural and responsive.

## License

This project is a React Native port of the original Flutter Yoga Guru application.