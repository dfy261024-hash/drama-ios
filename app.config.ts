import type { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'DramaCam',
  slug: 'drama-camera',
  scheme: 'dramacam',
  experiments: {
    ...config.experiments,
    typedRoutes: true,
  },
  plugins: [
    'expo-router',
    'expo-secure-store',
    ['expo-sensors', { motionPermission: '允许构图相机检测手机移动，以及时更新拍摄建议。' }],
    ['expo-camera', { cameraPermission: '允许构图相机使用相机，实时给你构图提示。' }],
    ['expo-media-library', {
      photosPermission: '允许构图相机读取你的相册。',
      savePhotosPermission: '允许构图相机保存照片到相册。',
    }],
  ],
  ios: {
    ...config.ios,
    bundleIdentifier: 'dev.jackfruit3101.dramacam',
    supportsTablet: false,
    buildNumber: '1',
    infoPlist: {
      ...(config.ios?.infoPlist ?? {}),
      CFBundleDisplayName: '构图相机',
      NSCameraUsageDescription: '构图相机需要使用相机，实时给你构图提示。',
      NSMicrophoneUsageDescription: '构图相机需要使用麦克风录制视频。',
      NSPhotoLibraryAddUsageDescription: '构图相机需要将照片保存到相册。',
      NSPhotoLibraryUsageDescription: '构图相机需要读取本地相册，方便回看作品。',
    },
  },
});
