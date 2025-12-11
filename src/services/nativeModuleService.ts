import { Platform, NativeModules } from 'react-native';

/**
 * NativeModuleService
 * 
 * Provides bridge to native platform channels for custom yoga classifier model
 * This mirrors the platform channel implementation from lib/bndbox.dart
 */

interface NativeModuleInterface {
  predictData(model: string, poses: number[]): Promise<number>;
}

const { OndeviceML } = NativeModules;

/**
 * Service for calling native yoga pose prediction
 */
export class NativeModuleService {
  private isAvailable: boolean;

  constructor() {
    this.isAvailable = OndeviceML !== undefined;
    if (!this.isAvailable) {
      console.warn(
        'Native yoga classifier module not available. ' +
        'Install the native module for pose classification.'
      );
    }
  }

  /**
   * Get prediction from native yoga classifier
   * 
   * @param model - Model name (e.g., 'downward_dog')
   * @param poses - Array of keypoint coordinates [x1, y1, x2, y2, ...]
   * @returns Confidence score between 0 and 1
   */
  async predictData(model: string, poses: number[]): Promise<number> {
    if (!this.isAvailable) {
      console.warn('Native module not available, returning mock prediction');
      return Math.random(); // Mock response
    }

    try {
      const result = await OndeviceML.predictData({
        model,
        arg: poses,
      });
      
      return typeof result === 'number' ? result : parseFloat(result);
    } catch (error) {
      console.error('Failed to get prediction from native module:', error);
      throw error;
    }
  }

  /**
   * Check if native module is available
   */
  getIsAvailable(): boolean {
    return this.isAvailable;
  }
}

export default new NativeModuleService();
