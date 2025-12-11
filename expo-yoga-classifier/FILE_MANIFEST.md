# File Manifest - Expo Yoga Classifier Module

This document lists all files in the expo-yoga-classifier module.

## Documentation (8 files)

### Primary Documentation
- `README.md` - Complete API reference and usage guide (main entry point)
- `INTEGRATION.md` - Flutter to Expo migration guide with step-by-step instructions
- `BUILD.md` - Build, deployment, and CI/CD configuration guide

### Reference Documentation
- `QUICK_REFERENCE.md` - Quick command and API reference card
- `PLATFORM_NOTES.md` - Platform-specific implementation details
- `SUMMARY.md` - High-level implementation summary
- `CHANGELOG.md` - Version history and release notes
- `CHECKLIST.md` - Validation and testing checklist

## Configuration Files (5 files)

- `package.json` - NPM package configuration (module metadata)
- `expo-module.config.json` - Expo module configuration
- `tsconfig.json` - TypeScript configuration (module source)
- `plugin/tsconfig.json` - TypeScript configuration (config plugin)
- `example/app.json.example` - Example Expo app configuration

## TypeScript Source (5 files)

### Module Source (`src/`)
- `src/index.ts` - Main API exports with full documentation
- `src/YogaClassifierModule.ts` - Native module bindings

### Config Plugin (`plugin/src/`)
- `plugin/src/index.ts` - Plugin entry point
- `plugin/src/withYogaClassifierAssets.ts` - Asset bundling implementation

### Examples (`example/`)
- `example/YogaClassifierHelper.ts` - Helper class and React hook

## React Components (4 files)

- `example/TestScreen.tsx` - Standalone test UI component
- `example/BndBox.tsx` - React Native BndBox component (Flutter port)
- `example/__tests__/yogaClassifier.test.ts` - Comprehensive unit tests

## Native Implementation - Android (2 files)

- `android/build.gradle` - Gradle build configuration
- `android/src/main/java/com/yogaguru/classifier/YogaClassifierModule.kt` - Kotlin implementation

## Native Implementation - iOS (2 files)

- `ios/YogaClassifierModule.swift` - Swift implementation
- `ios/YogaClassifier.podspec` - CocoaPods specification

## Other Files (2 files)

- `LICENSE` - MIT License
- `.gitignore` - Git ignore rules
- `.npmignore` - NPM publish ignore rules

## Total: 28 Files

## File Sizes (approximate)

### Documentation: ~50 KB
- Comprehensive guides and references
- Code examples and migration instructions
- Platform notes and troubleshooting

### Source Code: ~30 KB
- TypeScript implementation
- Native Android (Kotlin)
- Native iOS (Swift)
- Config plugin

### Examples: ~25 KB
- Test screen
- Component examples
- Unit tests

### Configuration: ~5 KB
- Package configs
- Module configs
- Build configs

## Lines of Code (approximate)

- **Documentation**: ~3,500 lines
- **TypeScript**: ~800 lines
- **Kotlin**: ~120 lines
- **Swift**: ~100 lines
- **Tests**: ~300 lines
- **Config**: ~100 lines

**Total: ~4,920 lines**

## Key Files for Different Audiences

### App Developers
Start with these:
1. `README.md` - API reference
2. `QUICK_REFERENCE.md` - Quick commands
3. `example/BndBox.tsx` - Component example
4. `example/YogaClassifierHelper.ts` - Helper utilities

### Migration from Flutter
Focus on these:
1. `INTEGRATION.md` - Step-by-step migration
2. `example/BndBox.tsx` - Flutter widget port
3. `SUMMARY.md` - Side-by-side comparison

### Module Developers
Review these:
1. `src/index.ts` - TypeScript API
2. `android/.../YogaClassifierModule.kt` - Android native
3. `ios/YogaClassifierModule.swift` - iOS native
4. `PLATFORM_NOTES.md` - Implementation details

### DevOps/Build Engineers
See these:
1. `BUILD.md` - Build instructions
2. `plugin/src/withYogaClassifierAssets.ts` - Asset bundling
3. `package.json` - Dependencies
4. `CHECKLIST.md` - Validation steps

### QA/Testing
Use these:
1. `CHECKLIST.md` - Testing checklist
2. `example/TestScreen.tsx` - Test UI
3. `example/__tests__/yogaClassifier.test.ts` - Unit tests

## File Dependencies

```
package.json
├── src/index.ts
│   └── src/YogaClassifierModule.ts
│       ├── android/.../YogaClassifierModule.kt
│       └── ios/YogaClassifierModule.swift
├── plugin/src/index.ts
│   └── plugin/src/withYogaClassifierAssets.ts
└── example/
    ├── TestScreen.tsx
    ├── BndBox.tsx
    └── YogaClassifierHelper.ts
        └── src/index.ts
```

## Build Output (not in repo)

When built, generates:
- `build/` - Compiled TypeScript (module)
- `plugin/build/` - Compiled TypeScript (plugin)
- `node_modules/` - Dependencies

## Asset Requirements

Not included in module, must be provided by consuming app:
- `*.tflite` files in configured models directory
- Example: `assets/models/yoga_classifier.tflite`

## Version Information

- **Module Version**: 1.0.0
- **TensorFlow Lite**: 2.13.0 (Android & iOS)
- **Minimum Android**: API 21 (Android 5.0)
- **Minimum iOS**: 13.0
- **Expo SDK**: 48+
- **React Native**: 0.71+
- **Node.js**: 16+

## File Naming Conventions

- **Documentation**: UPPERCASE.md (e.g., README.md, BUILD.md)
- **Source Code**: camelCase.ts (e.g., index.ts, YogaClassifierModule.ts)
- **Components**: PascalCase.tsx (e.g., BndBox.tsx, TestScreen.tsx)
- **Tests**: camelCase.test.ts (e.g., yogaClassifier.test.ts)
- **Native**: PascalCase.kt/.swift (e.g., YogaClassifierModule.kt)

## File Encoding

- All text files: UTF-8
- Line endings: LF (Unix-style)
- No BOM (Byte Order Mark)

## File Permissions

Standard permissions:
- Documentation: 644 (rw-r--r--)
- Source code: 644 (rw-r--r--)
- Scripts: 755 (rwxr-xr-x) if any

## Maintenance

### Adding New Files

When adding new files, update:
1. This manifest
2. `.gitignore` if needed
3. `.npmignore` if needed
4. `package.json` if it affects build

### Removing Files

When removing files, check:
1. Dependencies in other files
2. Documentation references
3. Build scripts
4. Import statements

## License

All files are licensed under MIT License. See `LICENSE` file.

## Last Updated

- **Date**: 2024-01-01
- **Version**: 1.0.0
- **Total Files**: 28
- **Total Size**: ~110 KB
- **Lines of Code**: ~4,920

---

**Note**: This manifest is automatically maintained. When adding or modifying files, please update this document accordingly.
