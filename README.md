# Yoga Guru

<img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/HomePage.png" alt="Home" height="350"/><img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/BeginnerPage.png" alt="Beginner" height="350"/><img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/IntermediatePage.png" alt="Intermediate" height="350"/><img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/AdvancePage.png" alt="Advance" height="350"/>

<img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/ProfilePage.png" alt="Profile" height="350"/><img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/UpdateProfilePage.png" alt="Update Profile" height="350"/><img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/Inference.png" alt="Inference" height="350"/>

**Yoga Guru** is your personalized yoga trainer app. The original Flutter implementation uses PoseNet, a pre-trained deep learning model, to estimate body poses in real time and predict yoga asanas. We are in the process of migrating this to an Expo/React Native application with TypeScript support.

## Getting Started

This project is a **monorepo** with both Flutter and Expo implementations. Choose the platform you want to work with:

### Flutter (Original Implementation)

```sh
# change directories
cd Yoga-Guru

# run the app
flutter run
```

### Expo (React Native with TypeScript)

```sh
# Install dependencies (from root directory)
npm install

# or use the convenience script from root
npm run expo:start

# Run on Android
npm run expo:android

# Run on iOS
npm run expo:ios

# Run on web
npm run expo:web
```

## Flutter Project Structure

The original Flutter implementation is documented below. The Expo version mirrors this architecture using React Navigation and a UserContext provider.

<img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/yoga-guru-project-struct.jpg" alt="project structure" height="650"/>

Let's look at the lib folder

<img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/yoga-guru-project-struct-cropped.jpg" alt="project structure" height="400"/>

### 1. main.dart
**main.dart** loads data from shared preferences and the camera module. It also defines routes for **home**, **login** and **register** pages. If the user is already logged in, it sets the initial route to **home.dart** else **login.dart**.

### 2. login.dart
**login.dart** defines a *Login* class, which is a stateful widget. It contains the textfields required to login into the app. The Login button calls the *_login()* method which routes to **home.dart**. Also contains a button to send the user to **register.dart**.

### 3. register.dart
**register.dart** defines a *Register* class, which is a stateful widget. It contains the textfields required to login into the app. The Login button calls the *_register()* method which routes to **home.dart**. Also contains a button to send the user to **login.dart**.

<img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/HomePage.png" alt="Home" align="right" height="300"/>

### 4. home.dart
**home.dart** defines a *Home* class, which is a stateless widget. It contains buttons which routes the user to **poses.dart** according to the button they press. Each button (beginner, intermediate, advance) call a method *_onPoseSelect()*. 

This *_onPoseSelect()* method is quite important as the arguments given to this function decides which list of poses needs to be shown on the poses page.

<br /><br /><br />

<img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/BeginnerPage.png" alt="Beginner" align="left" height="300"/>

### 5. poses.dart
**poses.dart** defines a *Poses* class, which is a stateless widget. It shows a list of available poses as [swipable cards](https://pub.dev/packages/flutter_swiper). The code of the custom cards can be found in **yoga_card.dart** file. Each card is clickable and calls the *_onSelect()* method which directs the user to the InferencePage (**inference.dart**).

<br /><br /><br /><br /><br />

<img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/Inference.png" alt="Inference" align="right" height="300"/>

### 6. inference.dart
**inference.dart** defines a *InferencePage* class, which is a stateful widget. It is the class which loads the posenet model. It initializes the Camera object with the camera instance and *_setRecognitions()* callback function. The *_setRecognitions()* method is responsibe for saving the predicted output of the PoseNet model into a List (*_recognitions*). This list of predicted values (*_recognitions*) is then passed to **BndBox's** constructor.

You can read more about the implementation [here](https://github.com/shaqian/flutter_tflite#posenet).

<br /><br />

### 7. camera.dart
**camera.dart** defines a *Camera* class, which is a stateful widget. It contains code related to camera initialization and calls *Tflite.runPoseNetOnFrame()* method by passing in the current *CameraImage* as an argument. The output (predictions) of this method is given as an argument to the *_setRecognitions()* method, which was passed to Camera() as callback.

### 8. bndbox.dart
**bndbox.dart** defines a *BndBox* class, which is a stateless widget. It takes the List of predictions (*_recognitions*) and plot keypoints on the screen. It also prints the accuracy of the model in %.

<img src="https://github.com/adityaas26/Yoga-Guru/blob/master/screenshots/ProfilePage.png" alt="Profile" align="right" height="300"/>

### 9. profile.dart
**profile.dart** defines a *Profile* class, which is a stateful widget. It contains the code for viewing and updating the user's profile data.

<br /><br /><br /><br /><br /><br />

## Expo Project Structure

The Expo implementation is located in `apps/yoga-mobile/` and follows this structure:

```
apps/yoga-mobile/
├── app/                          # Expo Router app directory
│   ├── (auth)/                   # Authentication stack
│   │   ├── _layout.tsx           # Auth navigation layout
│   │   ├── login.tsx             # Login screen
│   │   └── register.tsx          # Registration screen
│   ├── (home)/                   # Home/authenticated stack
│   │   ├── _layout.tsx           # Home navigation layout
│   │   ├── index.tsx             # Home screen with difficulty selection
│   │   ├── poses.tsx             # Pose list for selected difficulty
│   │   ├── inference.tsx         # Real-time pose inference screen
│   │   └── profile.tsx           # User profile and settings
│   └── _layout.tsx               # Root navigation with UserProvider
├── contexts/
│   └── UserContext.tsx           # Global user state management
├── components/                   # Reusable React components
├── constants/                    # App-wide constants
├── assets/
│   ├── images/                   # UI images
│   ├── yoga-images/              # Yoga onboarding assets
│   ├── poses/                    # Pose illustration assets
│   └── models/                   # TensorFlow Lite models
├── hooks/                        # Custom React hooks
├── metro.config.js               # Metro bundler configuration with path aliases
├── app.json                      # Expo app configuration
├── tsconfig.json                 # TypeScript configuration with @ alias
└── package.json                  # Dependencies and scripts
```

### Key Features

#### Navigation Structure
The Expo app uses `expo-router` with two main stacks:
- **Auth Stack**: Login and Registration screens
- **Home Stack**: Home, Poses, Inference, and Profile screens

Navigation is automatically switched based on authentication state via the `useUser()` hook.

#### User Context
A global `UserContext` replaces the static `User` class from the Flutter implementation:

```typescript
import { useUser } from '@/contexts/UserContext';

function MyComponent() {
  const { user, setUser, clearUser, isLoggedIn, isLoading } = useUser();
  // Access user data and methods
}
```

The context:
- Persists user data using AsyncStorage (equivalent to SharedPreferences)
- Exposes the same user shape as the Flutter implementation (email, uid, displayName, photoUrl)
- Provides loading state for initial rehydration
- Handles login/logout state management

#### Asset Management
All assets from the Flutter app are available in the Expo version:
- Pose illustrations are in `assets/poses/`
- Onboarding artwork is in `assets/yoga-images/`
- TensorFlow Lite models are in `assets/models/`

Assets are imported via `require()` in components:
```typescript
import { Image } from 'react-native';
const poseImage = require('@/assets/poses/Tadasana.png');
<Image source={poseImage} />
```

#### Metro Bundler Configuration
Path aliases are configured in `metro.config.js` and `tsconfig.json`:
- `@/*` resolves to the app root
- Enables clean imports like `@/contexts/UserContext`

### Running the Expo App

From the root directory:

```bash
# Start the Expo development server
npm run expo:start

# On a separate terminal, connect to the server:
# - Press 'a' for Android
# - Press 'i' for iOS
# - Press 'w' for web
```

The app will automatically route logged-in users to the home stack based on persisted AsyncStorage data, matching the behavior of the original Flutter implementation.

### Future Work

- [ ] Integrate Firebase Authentication for real login/signup
- [ ] Implement TensorFlow Lite pose estimation using react-native-tflite or expo-tflite
- [ ] Add camera support for live inference
- [ ] Port yoga pose data from Firebase/local database
- [ ] Implement profile photo upload to Firebase Storage
- [ ] Add navigation state persistence
- [ ] E2E testing with Detox or Maestro

## Support

<a href="https://www.buymeacoffee.com/iBZjXRz" target="_blank"><img src="https://www.buymeacoffee.com/assets/img/custom_images/purple_img.png" alt="Buy Me A Coffee" style="height: 41px !important;width: 174px !important;box-shadow: 0px 3px 2px 0px rgba(190, 190, 190, 0.5) !important;-webkit-box-shadow: 0px 3px 2px 0px rgba(190, 190, 190, 0.5) !important;" ></a>


Reach out to me at any of the following platforms:
- Portfolio Website: [adityasharma.me](https://adityasharma.me)
- Email: [adityaas26@gmail.com](mailto:adityaas26@gmail.com)
- Twitter: [@BetaPundit](https://twitter.com/BetaPundit)
- LinkedIn: [aditya-sharma26](https://www.linkedin.com/in/aditya-sharma26/)

## Resources to help you start

### Flutter Resources
- [Lab: Write your first Flutter app](https://flutter.dev/docs/get-started/codelab)
- [Cookbook: Useful Flutter samples](https://flutter.dev/docs/cookbook)
- [Flutter Documentation](https://flutter.dev/docs)

### Expo/React Native Resources
- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router Documentation](https://docs.expo.dev/routing/introduction/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
