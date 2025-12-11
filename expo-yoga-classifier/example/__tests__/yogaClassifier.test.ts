/**
 * Unit tests for expo-yoga-classifier module
 * 
 * Run with: npm test or jest
 */

import { predictData, preloadModel, unloadModel } from 'expo-yoga-classifier';

// Sample keypoint data for testing
const CORRECT_POSE_KEYPOINTS = [
  0.5, 0.2,   // nose
  0.45, 0.18, // left eye
  0.55, 0.18, // right eye
  0.4, 0.2,   // left ear
  0.6, 0.2,   // right ear
  0.3, 0.4,   // left shoulder
  0.7, 0.4,   // right shoulder
  0.2, 0.6,   // left elbow
  0.8, 0.6,   // right elbow
  0.15, 0.8,  // left wrist
  0.85, 0.8,  // right wrist
  0.35, 0.7,  // left hip
  0.65, 0.7,  // right hip
  0.35, 0.9,  // left knee
  0.65, 0.9,  // right knee
  0.35, 1.0,  // left ankle
  0.65, 1.0,  // right ankle
];

const WRONG_POSE_KEYPOINTS = [
  0.5, 0.3,
  0.4, 0.25,
  0.6, 0.25,
  0.3, 0.3,
  0.7, 0.3,
  0.4, 0.5,
  0.6, 0.5,
  0.45, 0.7,
  0.55, 0.7,
  0.45, 0.9,
  0.55, 0.9,
  0.45, 0.6,
  0.55, 0.6,
  0.45, 0.8,
  0.55, 0.8,
  0.45, 1.0,
  0.55, 1.0,
];

describe('YogaClassifier Module', () => {
  const MODEL_NAME = 'yoga_classifier';

  beforeAll(async () => {
    // Preload model before running tests
    await preloadModel(MODEL_NAME);
  });

  afterAll(async () => {
    // Clean up after tests
    await unloadModel(MODEL_NAME);
  });

  describe('preloadModel', () => {
    it('should load model without errors', async () => {
      await expect(preloadModel(MODEL_NAME)).resolves.not.toThrow();
    });

    it('should handle loading same model twice', async () => {
      await preloadModel(MODEL_NAME);
      await expect(preloadModel(MODEL_NAME)).resolves.not.toThrow();
    });

    it('should throw error for non-existent model', async () => {
      await expect(preloadModel('nonexistent_model')).rejects.toThrow();
    });
  });

  describe('predictData', () => {
    it('should return a number between 0 and 1', async () => {
      const result = await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
      
      expect(typeof result).toBe('number');
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(1);
    });

    it('should return high accuracy for correct pose', async () => {
      const result = await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
      
      expect(result).toBeGreaterThan(0.5);
    });

    it('should return low accuracy for wrong pose', async () => {
      const result = await predictData(MODEL_NAME, WRONG_POSE_KEYPOINTS);
      
      expect(result).toBeLessThan(0.5);
    });

    it('should handle empty keypoints array', async () => {
      await expect(predictData(MODEL_NAME, [])).rejects.toThrow();
    });

    it('should handle invalid keypoints', async () => {
      const invalidKeypoints = [1, 2, 3]; // Too few keypoints
      await expect(predictData(MODEL_NAME, invalidKeypoints)).rejects.toThrow();
    });

    it('should be consistent for same input', async () => {
      const result1 = await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
      const result2 = await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
      
      expect(result1).toBeCloseTo(result2, 2); // Within 0.01
    });

    it('should handle rapid successive calls', async () => {
      const promises = Array(10).fill(null).map(() => 
        predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS)
      );
      
      const results = await Promise.all(promises);
      
      results.forEach(result => {
        expect(result).toBeGreaterThanOrEqual(0);
        expect(result).toBeLessThanOrEqual(1);
      });
    });
  });

  describe('unloadModel', () => {
    it('should unload model without errors', async () => {
      await preloadModel('test_model');
      await expect(unloadModel('test_model')).resolves.not.toThrow();
    });

    it('should handle unloading non-existent model', async () => {
      await expect(unloadModel('nonexistent')).resolves.not.toThrow();
    });
  });

  describe('Performance', () => {
    it('should predict within acceptable time', async () => {
      const startTime = Date.now();
      await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
      const duration = Date.now() - startTime;
      
      expect(duration).toBeLessThan(200); // Should be < 200ms
    });

    it('should be faster with preloaded model', async () => {
      // First prediction (model already loaded)
      const startTime1 = Date.now();
      await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
      const duration1 = Date.now() - startTime1;
      
      // Second prediction
      const startTime2 = Date.now();
      await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
      const duration2 = Date.now() - startTime2;
      
      expect(duration2).toBeLessThanOrEqual(duration1);
    });
  });

  describe('Edge Cases', () => {
    it('should handle normalized keypoints (0-1)', async () => {
      const normalizedKeypoints = CORRECT_POSE_KEYPOINTS.map(v => 
        Math.max(0, Math.min(1, v))
      );
      
      const result = await predictData(MODEL_NAME, normalizedKeypoints);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(1);
    });

    it('should handle keypoints at boundaries', async () => {
      const boundaryKeypoints = Array(34).fill(0);
      const result = await predictData(MODEL_NAME, boundaryKeypoints);
      
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(1);
    });

    it('should handle large keypoint values', async () => {
      const largeKeypoints = CORRECT_POSE_KEYPOINTS.map(v => v * 1000);
      
      // May or may not throw depending on model, but should handle gracefully
      try {
        const result = await predictData(MODEL_NAME, largeKeypoints);
        expect(result).toBeGreaterThanOrEqual(0);
        expect(result).toBeLessThanOrEqual(1);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe('Multiple Models', () => {
    it('should handle multiple models simultaneously', async () => {
      await preloadModel('model1');
      await preloadModel('model2');
      
      // Both should work without interfering
      await expect(predictData('model1', CORRECT_POSE_KEYPOINTS)).resolves.toBeDefined();
      await expect(predictData('model2', CORRECT_POSE_KEYPOINTS)).resolves.toBeDefined();
      
      await unloadModel('model1');
      await unloadModel('model2');
    });
  });
});

describe('YogaClassifier Integration', () => {
  it('should match Flutter implementation behavior', async () => {
    // This test validates that the Expo module produces similar results
    // to the original Flutter implementation
    
    const MODEL_NAME = 'yoga_classifier';
    await preloadModel(MODEL_NAME);
    
    const accuracy = await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
    
    // The label should match Flutter's logic
    const label = accuracy < 0.5 
      ? 'Wrong Pose' 
      : `${(accuracy * 100).toFixed(0)}%`;
    
    expect(label).not.toBe('Wrong Pose');
    expect(label).toMatch(/^\d+%$/);
    
    await unloadModel(MODEL_NAME);
  });

  it('should update counter correctly', async () => {
    const MODEL_NAME = 'yoga_classifier';
    await preloadModel(MODEL_NAME);
    
    let counter = 0;
    
    const updateCounter = (perc: number) => {
      if (perc > 0.5) {
        counter = counter + perc / 100;
        if (counter >= 1) counter = 1.0;
      }
    };
    
    // Simulate multiple predictions
    for (let i = 0; i < 5; i++) {
      const accuracy = await predictData(MODEL_NAME, CORRECT_POSE_KEYPOINTS);
      updateCounter(accuracy);
    }
    
    expect(counter).toBeGreaterThan(0);
    expect(counter).toBeLessThanOrEqual(1);
    
    await unloadModel(MODEL_NAME);
  });
});

describe('Error Handling', () => {
  it('should provide meaningful error messages', async () => {
    try {
      await predictData('nonexistent_model', CORRECT_POSE_KEYPOINTS);
      fail('Should have thrown an error');
    } catch (error) {
      expect(error.message).toContain('model');
    }
  });

  it('should handle model loading failures gracefully', async () => {
    try {
      await preloadModel('invalid/path/model');
      fail('Should have thrown an error');
    } catch (error) {
      expect(error).toBeDefined();
      expect(error.message).toBeTruthy();
    }
  });
});
