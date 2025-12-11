import { NativeModulesProxy, EventEmitter, Subscription } from 'expo-modules-core';

import YogaClassifierModule from './YogaClassifierModule';

export interface PredictionResult {
  accuracy: number;
}

/**
 * Predicts the accuracy of a yoga pose based on keypoint coordinates.
 * 
 * @param modelName - The name of the TensorFlow Lite model file (without .tflite extension).
 *                    For example, "yoga_classifier" will load "yoga_classifier.tflite".
 * @param keypoints - An array of normalized keypoint coordinates (x, y pairs).
 *                    The array length should match the model's expected input size.
 * 
 * @returns A promise that resolves to the prediction accuracy as a float between 0 and 1.
 * 
 * @example
 * ```typescript
 * const keypoints = [0.5, 0.3, 0.6, 0.4, ...]; // x, y pairs for each keypoint
 * const accuracy = await predictData('yoga_classifier', keypoints);
 * console.log(`Pose accuracy: ${accuracy * 100}%`);
 * ```
 */
export async function predictData(modelName: string, keypoints: number[]): Promise<number> {
  return await YogaClassifierModule.predictData(modelName, keypoints);
}

/**
 * Preloads a TensorFlow Lite model into memory for faster subsequent predictions.
 * 
 * @param modelName - The name of the TensorFlow Lite model file (without .tflite extension).
 * 
 * @returns A promise that resolves when the model is loaded.
 * 
 * @example
 * ```typescript
 * await preloadModel('yoga_classifier');
 * // Model is now loaded and ready for fast predictions
 * ```
 */
export async function preloadModel(modelName: string): Promise<void> {
  return await YogaClassifierModule.preloadModel(modelName);
}

/**
 * Releases a loaded model from memory.
 * 
 * @param modelName - The name of the TensorFlow Lite model file to unload.
 * 
 * @returns A promise that resolves when the model is unloaded.
 */
export async function unloadModel(modelName: string): Promise<void> {
  return await YogaClassifierModule.unloadModel(modelName);
}
