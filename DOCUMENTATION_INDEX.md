# Documentation Index

Complete guide to all documentation for the Yoga Guru React Native/Expo project.

## 🚀 Getting Started

### New to the Project?
1. Start with **PROJECT_OVERVIEW.md** - High-level overview
2. Read **QUICKSTART.md** - Get running in 5 minutes
3. Check **EXPO_README.md** - Implementation details

### Setup & Configuration
- **SETUP.md** - Detailed installation and configuration
- **.env.example** - Environment variables template
- **app.json** - Expo configuration file
- **package.json** - NPM dependencies

## 📚 Core Documentation

### Architecture & Design
- **ARCHITECTURE.md** - System design, component hierarchy, data flow
  - Component structure
  - Type system
  - State management
  - Performance considerations
  - Error handling

### Implementation Guides
- **EXPO_README.md** - Expo-specific implementation
  - Project structure
  - Key features
  - Performance optimization
  - Known limitations
  - Setup instructions

- **TFLITE_INTEGRATION.md** - TensorFlow Lite integration
  - 3 implementation approaches
  - Model format requirements
  - Performance benchmarks
  - Debugging guide

- **NATIVE_MODULE_SETUP.md** - Native module integration
  - Android implementation
  - iOS implementation
  - Model file organization
  - Testing the integration
  - Troubleshooting

### Performance & Optimization
- **PERFORMANCE_GUIDE.md** - Real-time performance optimization
  - Profiling strategies
  - Optimization techniques
  - Platform-specific optimizations
  - Benchmarking results
  - Performance checklist

### Migration & Comparison
- **MIGRATION_GUIDE.md** - Flutter to React Native migration
  - File structure mapping
  - Component comparison
  - Type system differences
  - Platform channel bridge
  - Key learnings

## 📋 File Organization

### Source Code (`src/`)
```
src/
├── App.tsx                      # Root navigation component
├── components/
│   ├── Camera.tsx              # Camera + PoseNet inference
│   ├── BndBox.tsx              # Keypoint overlay + progress
│   └── index.ts                # Component exports
├── screens/
│   ├── PosesScreen.tsx         # Pose selection
│   ├── InferenceScreen.tsx     # Inference coordinator
│   └── index.ts                # Screen exports
├── services/
│   ├── poseNetService.ts       # TFLite wrapper
│   ├── nativeModuleService.ts  # Native bridge
│   └── index.ts                # Service exports
├── types/
│   └── index.ts                # TypeScript types
└── index.ts                    # Root exports
```

### Configuration Files
```
.
├── app.json                    # Expo configuration
├── package.json                # NPM dependencies
├── tsconfig.json               # TypeScript configuration
├── babel.config.js             # Babel configuration
├── .env.example                # Environment template
├── .gitignore                  # Git ignore rules
└── index.js                    # App entry point
```

### Documentation Files
```
docs/
├── SETUP.md                    # Setup instructions
├── ARCHITECTURE.md             # System architecture
├── TFLITE_INTEGRATION.md       # ML integration
├── NATIVE_MODULE_SETUP.md      # Native modules
└── PERFORMANCE_GUIDE.md        # Performance optimization

Root Documentation:
├── QUICKSTART.md               # 5-minute startup guide
├── EXPO_README.md              # Expo implementation
├── MIGRATION_GUIDE.md          # Flutter comparison
├── PROJECT_OVERVIEW.md         # Project overview
└── DOCUMENTATION_INDEX.md      # This file
```

## 🎯 Quick Navigation

### By Role

#### **Frontend Developer**
1. QUICKSTART.md
2. ARCHITECTURE.md - Components & screens section
3. EXPO_README.md - Features section
4. PERFORMANCE_GUIDE.md - Optimization section

#### **Machine Learning Engineer**
1. TFLITE_INTEGRATION.md - Main resource
2. PERFORMANCE_GUIDE.md - Performance section
3. docs/NATIVE_MODULE_SETUP.md - Model integration

#### **iOS Developer**
1. SETUP.md - iOS section
2. docs/NATIVE_MODULE_SETUP.md - iOS implementation
3. docs/TFLITE_INTEGRATION.md - iOS-specific notes

#### **Android Developer**
1. SETUP.md - Android section
2. docs/NATIVE_MODULE_SETUP.md - Android implementation
3. docs/TFLITE_INTEGRATION.md - Android-specific notes

#### **Project Lead/Architect**
1. PROJECT_OVERVIEW.md
2. ARCHITECTURE.md
3. MIGRATION_GUIDE.md - Technical decisions
4. PERFORMANCE_GUIDE.md - Quality metrics

## 📖 Documentation Map

### Getting Started Path
```
Start Here
    ↓
PROJECT_OVERVIEW.md (5 min read)
    ↓
QUICKSTART.md (5 min setup)
    ↓
EXPO_README.md (10 min read)
    ↓
Choose your path:
    ├→ ARCHITECTURE.md (Frontend dev)
    ├→ TFLITE_INTEGRATION.md (ML engineer)
    └→ PERFORMANCE_GUIDE.md (Performance focus)
```

### Deep Dive Path
```
Specific Problem?
    ↓
Find relevant doc:
├─ Setup issue → SETUP.md
├─ Architecture question → ARCHITECTURE.md
├─ ML/TFLite issue → TFLITE_INTEGRATION.md
├─ Native code issue → NATIVE_MODULE_SETUP.md
├─ Performance issue → PERFORMANCE_GUIDE.md
└─ Migration question → MIGRATION_GUIDE.md
```

### Feature Implementation Path
```
New Feature?
    ↓
1. Understand architecture → ARCHITECTURE.md
2. Check examples → EXPO_README.md
3. Consider performance → PERFORMANCE_GUIDE.md
4. Write code in `src/`
5. Run and test
6. Optimize if needed → PERFORMANCE_GUIDE.md
```

## 📝 Document Descriptions

### QUICKSTART.md (5-15 min)
**What**: Get the app running immediately  
**For**: Everyone new to the project  
**Contains**:
- Prerequisites checklist
- 3-step installation
- 3 ways to run the app
- Basic troubleshooting

### PROJECT_OVERVIEW.md (10 min)
**What**: High-level project overview  
**For**: New team members, project leads  
**Contains**:
- Project context and goals
- Repository structure
- Technology stack
- Key features
- Deployment options

### EXPO_README.md (15 min)
**What**: Expo-specific implementation details  
**For**: React Native developers  
**Contains**:
- Project structure explanation
- Feature descriptions
- Camera integration details
- PoseNet service overview
- Future enhancements

### SETUP.md (20-30 min)
**What**: Detailed setup and configuration  
**For**: Developers setting up environment  
**Contains**:
- Prerequisite details
- Step-by-step installation
- Configuration options
- Environment variables
- Troubleshooting guide

### ARCHITECTURE.md (20-30 min)
**What**: Complete system architecture  
**For**: Developers and architects  
**Contains**:
- Component hierarchy
- Data flow diagrams
- Type system details
- Service descriptions
- State management approach

### TFLITE_INTEGRATION.md (30-45 min)
**What**: TensorFlow Lite integration guide  
**For**: ML engineers, native developers  
**Contains**:
- 3 implementation approaches
- Detailed code examples
- Model format specifications
- Performance benchmarks
- Debugging techniques

### NATIVE_MODULE_SETUP.md (45-60 min)
**What**: Native module implementation  
**For**: iOS and Android developers  
**Contains**:
- Android module implementation
- iOS module implementation
- Model file organization
- Testing procedures
- Dependency management

### PERFORMANCE_GUIDE.md (20-30 min)
**What**: Performance optimization strategies  
**For**: Performance engineers, developers  
**Contains**:
- Profiling techniques
- Optimization strategies
- Platform-specific tips
- Benchmarking results
- Performance checklist

### MIGRATION_GUIDE.md (20-30 min)
**What**: Flutter to React Native comparison  
**For**: Flutter developers learning React Native  
**Contains**:
- File structure mapping
- Component-to-component comparison
- Code examples for each mapping
- Type system differences
- Implementation strategies

## 🔍 Search by Topic

### Camera & Video
- QUICKSTART.md - "First Run Checklist"
- ARCHITECTURE.md - "Camera Integration"
- EXPO_README.md - "Camera Integration"
- TFLITE_INTEGRATION.md - "Frame Processing"

### TensorFlow Lite & ML
- TFLITE_INTEGRATION.md - Main resource
- ARCHITECTURE.md - "PoseNet Inference"
- PERFORMANCE_GUIDE.md - "Model Optimization"
- NATIVE_MODULE_SETUP.md - "Model File Organization"

### Native Code & Modules
- NATIVE_MODULE_SETUP.md - Main resource
- ARCHITECTURE.md - "Error Handling"
- SETUP.md - "Build Configuration"

### Performance & Optimization
- PERFORMANCE_GUIDE.md - Main resource
- EXPO_README.md - "Performance Optimization"
- ARCHITECTURE.md - "Performance Considerations"
- QUICKSTART.md - "Performance Expectations"

### Navigation & Routing
- ARCHITECTURE.md - "Navigation Flow"
- MIGRATION_GUIDE.md - "Navigation Structure"
- EXPO_README.md - "Navigation Flow"

### Type System & TypeScript
- ARCHITECTURE.md - "Type System"
- MIGRATION_GUIDE.md - "Type System Comparison"
- APP Code - `src/types/index.ts`

### Debugging & Troubleshooting
- QUICKSTART.md - "Troubleshooting"
- SETUP.md - "Troubleshooting"
- PERFORMANCE_GUIDE.md - "Debugging Performance"
- TFLITE_INTEGRATION.md - "Debugging"

## 💡 How to Use This Documentation

### For Quick Answers
1. Use Ctrl+F to search this index
2. Find your topic
3. Jump to the referenced document

### For Learning
1. Read PROJECT_OVERVIEW.md for context
2. Follow QUICKSTART.md to get running
3. Read ARCHITECTURE.md to understand the system
4. Dive into specific docs as needed

### For Troubleshooting
1. Find the relevant document from the Search by Topic section
2. Look for "Troubleshooting" or "Debugging" sections
3. Check the "Common Issues" section
4. If still stuck, check related documents

### For Contributing
1. Read PROJECT_OVERVIEW.md to understand the project
2. Read ARCHITECTURE.md to understand the codebase
3. Look at the relevant component/service documentation
4. Follow the "Code Style" section in PROJECT_OVERVIEW.md

## 📊 Documentation Statistics

| Document | Lines | Time to Read | Difficulty |
|----------|-------|--------------|------------|
| QUICKSTART.md | 300 | 5 min | Beginner |
| PROJECT_OVERVIEW.md | 450 | 10 min | Beginner |
| EXPO_README.md | 400 | 15 min | Intermediate |
| SETUP.md | 350 | 20 min | Beginner |
| ARCHITECTURE.md | 600 | 25 min | Intermediate |
| TFLITE_INTEGRATION.md | 700 | 30 min | Advanced |
| NATIVE_MODULE_SETUP.md | 600 | 45 min | Advanced |
| PERFORMANCE_GUIDE.md | 500 | 20 min | Intermediate |
| MIGRATION_GUIDE.md | 650 | 25 min | Intermediate |

**Total**: ~5,000 lines of documentation

## 🔗 Cross-References

Many documents reference each other:

- **QUICKSTART** references SETUP.md for detailed instructions
- **PROJECT_OVERVIEW** references all other docs
- **ARCHITECTURE** references PERFORMANCE_GUIDE for optimization
- **EXPO_README** references TFLITE_INTEGRATION for ML details
- **TFLITE_INTEGRATION** references NATIVE_MODULE_SETUP for implementation
- **MIGRATION_GUIDE** compares Flutter code to React Native docs

## ✅ Checklist for New Developers

- [ ] Read PROJECT_OVERVIEW.md
- [ ] Follow QUICKSTART.md
- [ ] Get app running on device
- [ ] Read ARCHITECTURE.md
- [ ] Explore the `src/` directory
- [ ] Read docs relevant to your role
- [ ] Set up IDE per SETUP.md
- [ ] Run type checking: `npm run type-check`
- [ ] Understand the coordinate transformation in BndBox.tsx
- [ ] Ready to contribute!

## 📞 Getting Help

1. **Setup issues** → SETUP.md → Troubleshooting section
2. **Architecture questions** → ARCHITECTURE.md
3. **ML/TFLite issues** → TFLITE_INTEGRATION.md
4. **Native code issues** → NATIVE_MODULE_SETUP.md
5. **Performance issues** → PERFORMANCE_GUIDE.md
6. **General questions** → PROJECT_OVERVIEW.md

## 🎓 Learning Order by Role

### Frontend Engineer
1. QUICKSTART.md
2. PROJECT_OVERVIEW.md
3. ARCHITECTURE.md (focus on components and screens)
4. EXPO_README.md
5. PERFORMANCE_GUIDE.md

### Full Stack Developer
1. PROJECT_OVERVIEW.md
2. QUICKSTART.md
3. ARCHITECTURE.md (full read)
4. EXPO_README.md
5. TFLITE_INTEGRATION.md
6. NATIVE_MODULE_SETUP.md

### ML Engineer
1. PROJECT_OVERVIEW.md (skim)
2. ARCHITECTURE.md (focus on PoseNet section)
3. TFLITE_INTEGRATION.md (main focus)
4. NATIVE_MODULE_SETUP.md (sections for your platform)
5. PERFORMANCE_GUIDE.md

### DevOps/Release Engineer
1. PROJECT_OVERVIEW.md
2. SETUP.md (build section)
3. PERFORMANCE_GUIDE.md (benchmarking)
4. ARCHITECTURE.md (deployment notes)

---

**Last Updated**: December 2024  
**Version**: 1.0.0  
**Total Documentation**: 9 guides + source code comments
