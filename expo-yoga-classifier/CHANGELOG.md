# Changelog

All notable changes to the expo-yoga-classifier module will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-01-01

### Added

#### Core Features
- Native Expo module for yoga pose classification using TensorFlow Lite
- Android implementation with Kotlin and TensorFlow Lite 2.13.0
- iOS implementation with Swift and TensorFlow Lite 2.13.0
- TypeScript bindings with full type definitions

#### API
- `predictData(modelName, keypoints)` - Run inference on pose keypoints
- `preloadModel(modelName)` - Preload model for faster predictions
- `unloadModel(modelName)` - Unload model to free memory

#### Developer Tools
- `YogaClassifierHelper` class for easy integration
- `useYogaClassifier` React hook for component integration
- Example `BndBox` component matching Flutter implementation
- Test screen for validation and debugging

#### Documentation
- Comprehensive README with installation and usage instructions
- INTEGRATION.md guide for migrating from Flutter
- API reference documentation
- Platform-specific notes and troubleshooting guide
- Model requirements and conversion instructions

#### Build & Configuration
- Expo config plugin for automatic asset bundling
- Android Gradle configuration with TensorFlow Lite dependencies
- iOS Podspec with TensorFlow Lite Swift dependencies
- TypeScript build configuration
- Plugin build configuration

#### Examples
- TestScreen.tsx - Standalone test interface
- BndBox.tsx - React Native port of Flutter BndBox widget
- YogaClassifierHelper.ts - Helper class and custom hook

### Technical Details

#### Android
- Minimum SDK 21 (Android 5.0)
- Target SDK 33 (Android 13)
- TensorFlow Lite 2.13.0
- TensorFlow Lite Support 0.4.4
- Kotlin 1.6.10
- Concurrent model management with ConcurrentHashMap

#### iOS
- Minimum iOS 13.0
- Swift 5.4
- TensorFlow Lite Swift 2.13.0
- Memory-efficient model caching

#### Assets
- Automatic .tflite file bundling via config plugin
- Support for multiple models (per-asana)
- Configurable models directory path

### Migration Notes
- Replaces Flutter MethodChannel implementation
- Compatible with existing Flutter model files
- Maintains same prediction accuracy
- Improved performance with model preloading

### Known Limitations
- Requires Expo SDK 48 or higher
- Models must be in TensorFlow Lite format (.tflite)
- Model input must be 2D float array [1, n]
- Model output must be 2D float array [1, 1]

### Breaking Changes
- N/A (initial release)

### Deprecated
- N/A (initial release)

### Security
- No known security issues

## [Unreleased]

### Planned Features
- Model quantization support
- GPU acceleration option
- Model download from remote source
- Batch prediction support
- Caching layer for predictions
- Performance monitoring hooks
- Model versioning support
