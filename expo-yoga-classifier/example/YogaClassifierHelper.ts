import { predictData, preloadModel, unloadModel } from 'expo-yoga-classifier';

/**
 * Helper class to manage yoga classifier predictions
 * This replaces the Flutter MethodChannel implementation
 */
export class YogaClassifierHelper {
  private loadedModels: Set<string> = new Set();
  private currentModel: string | null = null;

  /**
   * Initialize and preload a model
   * @param modelName - Name of the model to load
   */
  async initialize(modelName: string): Promise<void> {
    try {
      await preloadModel(modelName);
      this.loadedModels.add(modelName);
      this.currentModel = modelName;
      console.log(`YogaClassifierHelper: Initialized model ${modelName}`);
    } catch (error) {
      console.error(`YogaClassifierHelper: Failed to initialize model ${modelName}:`, error);
      throw error;
    }
  }

  /**
   * Get prediction for yoga pose accuracy
   * This mimics the Flutter MethodChannel behavior
   * 
   * @param modelName - Name of the model to use
   * @param keypoints - Array of keypoint coordinates (x, y pairs)
   * @returns Accuracy value between 0 and 1
   */
  async getPrediction(modelName: string, keypoints: number[]): Promise<number> {
    try {
      // Preload model if not already loaded
      if (!this.loadedModels.has(modelName)) {
        await this.initialize(modelName);
      }

      const accuracy = await predictData(modelName, keypoints);
      return accuracy;
    } catch (error) {
      console.error('YogaClassifierHelper: Prediction failed:', error);
      throw error;
    }
  }

  /**
   * Format the accuracy result as a label
   * Matches the Flutter implementation logic
   * 
   * @param accuracy - Accuracy value from 0 to 1
   * @returns Formatted label string
   */
  formatAccuracyLabel(accuracy: number): string {
    if (accuracy < 0.5) {
      return 'Wrong Pose';
    }
    return `${(accuracy * 100).toFixed(0)}%`;
  }

  /**
   * Check if pose is correct based on threshold
   * @param accuracy - Accuracy value from 0 to 1
   * @param threshold - Minimum accuracy threshold (default 0.5)
   * @returns true if pose accuracy meets threshold
   */
  isPoseCorrect(accuracy: number, threshold: number = 0.5): boolean {
    return accuracy >= threshold;
  }

  /**
   * Switch to a different model
   * @param modelName - Name of the new model to use
   */
  async switchModel(modelName: string): Promise<void> {
    if (this.currentModel !== modelName) {
      await this.initialize(modelName);
    }
  }

  /**
   * Unload a specific model to free memory
   * @param modelName - Name of the model to unload
   */
  async releaseModel(modelName: string): Promise<void> {
    try {
      await unloadModel(modelName);
      this.loadedModels.delete(modelName);
      if (this.currentModel === modelName) {
        this.currentModel = null;
      }
      console.log(`YogaClassifierHelper: Released model ${modelName}`);
    } catch (error) {
      console.error(`YogaClassifierHelper: Failed to release model ${modelName}:`, error);
    }
  }

  /**
   * Unload all models
   */
  async releaseAll(): Promise<void> {
    const models = Array.from(this.loadedModels);
    await Promise.all(models.map(model => this.releaseModel(model)));
    console.log('YogaClassifierHelper: Released all models');
  }

  /**
   * Get the currently active model name
   */
  getCurrentModel(): string | null {
    return this.currentModel;
  }

  /**
   * Get list of all loaded models
   */
  getLoadedModels(): string[] {
    return Array.from(this.loadedModels);
  }
}

/**
 * Singleton instance for easy access
 */
export const yogaClassifier = new YogaClassifierHelper();

/**
 * React Hook for using the yoga classifier
 */
export function useYogaClassifier(modelName: string) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    let mounted = true;

    const loadModel = async () => {
      try {
        await yogaClassifier.initialize(modelName);
        if (mounted) {
          setIsLoaded(true);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(err as Error);
          setIsLoaded(false);
        }
      }
    };

    loadModel();

    return () => {
      mounted = false;
    };
  }, [modelName]);

  const predict = React.useCallback(
    async (keypoints: number[]) => {
      try {
        const accuracy = await yogaClassifier.getPrediction(modelName, keypoints);
        return accuracy;
      } catch (err) {
        setError(err as Error);
        throw err;
      }
    },
    [modelName]
  );

  return {
    isLoaded,
    error,
    predict,
    formatLabel: yogaClassifier.formatAccuracyLabel.bind(yogaClassifier),
    isPoseCorrect: yogaClassifier.isPoseCorrect.bind(yogaClassifier),
  };
}

// Note: Add React import if using the hook
import * as React from 'react';
