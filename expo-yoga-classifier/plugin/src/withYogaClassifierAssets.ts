import {
  ConfigPlugin,
  withDangerousMod,
  withXcodeProject,
  IOSConfig,
} from '@expo/config-plugins';
import * as fs from 'fs';
import * as path from 'path';

interface YogaClassifierPluginProps {
  /**
   * Path to the directory containing .tflite model files.
   * Defaults to 'assets/models' in the project root.
   */
  modelsPath?: string;
}

const withYogaClassifierAndroidAssets: ConfigPlugin<YogaClassifierPluginProps> = (
  config,
  props = {}
) => {
  return withDangerousMod(config, [
    'android',
    async (config) => {
      const modelsPath = props.modelsPath || 'assets/models';
      const projectRoot = config.modRequest.projectRoot;
      const modelsSourcePath = path.join(projectRoot, modelsPath);
      const androidAssetsPath = path.join(
        projectRoot,
        'android',
        'app',
        'src',
        'main',
        'assets'
      );

      // Create assets directory if it doesn't exist
      if (!fs.existsSync(androidAssetsPath)) {
        fs.mkdirSync(androidAssetsPath, { recursive: true });
      }

      // Copy all .tflite files to Android assets
      if (fs.existsSync(modelsSourcePath)) {
        const files = fs.readdirSync(modelsSourcePath);
        const tfliteFiles = files.filter((file) => file.endsWith('.tflite'));

        console.log(
          `[YogaClassifier] Copying ${tfliteFiles.length} .tflite model(s) to Android assets...`
        );

        tfliteFiles.forEach((file) => {
          const sourcePath = path.join(modelsSourcePath, file);
          const destPath = path.join(androidAssetsPath, file);
          fs.copyFileSync(sourcePath, destPath);
          console.log(`[YogaClassifier] Copied ${file} to Android assets`);
        });
      } else {
        console.warn(
          `[YogaClassifier] Models path not found: ${modelsSourcePath}`
        );
      }

      return config;
    },
  ]);
};

const withYogaClassifierIOSAssets: ConfigPlugin<YogaClassifierPluginProps> = (
  config,
  props = {}
) => {
  return withXcodeProject(config, async (config) => {
    const modelsPath = props.modelsPath || 'assets/models';
    const projectRoot = config.modRequest.projectRoot;
    const modelsSourcePath = path.join(projectRoot, modelsPath);

    if (fs.existsSync(modelsSourcePath)) {
      const files = fs.readdirSync(modelsSourcePath);
      const tfliteFiles = files.filter((file) => file.endsWith('.tflite'));

      console.log(
        `[YogaClassifier] Adding ${tfliteFiles.length} .tflite model(s) to iOS project...`
      );

      const project = config.modResults;
      const projectName = IOSConfig.XcodeUtils.getProjectName(projectRoot);

      tfliteFiles.forEach((file) => {
        const sourcePath = path.join(modelsSourcePath, file);
        const destPath = path.join(
          projectRoot,
          'ios',
          projectName,
          'Supporting',
          file
        );

        // Create Supporting directory if it doesn't exist
        const destDir = path.dirname(destPath);
        if (!fs.existsSync(destDir)) {
          fs.mkdirSync(destDir, { recursive: true });
        }

        // Copy file
        fs.copyFileSync(sourcePath, destPath);

        // Add to Xcode project
        project.addResourceFile(
          path.join('Supporting', file),
          {},
          project.getFirstTarget().uuid
        );

        console.log(`[YogaClassifier] Added ${file} to iOS project`);
      });
    } else {
      console.warn(
        `[YogaClassifier] Models path not found: ${modelsSourcePath}`
      );
    }

    return config;
  });
};

const withYogaClassifierAssets: ConfigPlugin<YogaClassifierPluginProps> = (
  config,
  props
) => {
  config = withYogaClassifierAndroidAssets(config, props);
  config = withYogaClassifierIOSAssets(config, props);
  return config;
};

export default withYogaClassifierAssets;
