export interface Keypoint {
  part: string;
  position: {
    x: number;
    y: number;
  };
  score: number;
}

export interface Pose {
  score: number;
  keypoints: Keypoint[];
}

export interface PoseNetResult {
  recognitions: Pose[];
  imageHeight: number;
  imageWidth: number;
}

export interface CameraState {
  isDetecting: boolean;
  recognitions: Pose[];
  imageHeight: number;
  imageWidth: number;
  label: string;
  percent: number;
  counter: number;
}
