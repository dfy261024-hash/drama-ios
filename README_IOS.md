# 构图相机（Drama 相机 iOS 版）

基于 [tommycyl/Drama](https://github.com/tommycyl/Drama)（MIT License，© 2026 Tommy_Cui）源码适配的 iOS 构建版本。

## 与原版的差异

- 应用名改为「构图相机」，显示名 `构图相机`，工程名 `DramaCam`。
- Bundle ID：`dev.jackfruit3101.dramacam`。
- `app.json` 中移除了原仓库的 EAS projectId / owner 与 Android 更新链接依赖。
- 关闭 `newArchEnabled`，使用 Expo SDK 52 兼容的旧架构。
- 「我的 → 关于」里 iOS 端隐藏了检查更新按钮；原来的检查更新只面向 Android APK（GitHub Release 的 APK 资源），iOS 端重新安装新包更新。
- 权限文案改为「构图相机」。
- 应用图标转为不含透明通道的 RGB（App Store 要求）。
- 其余相机引导逻辑（单次请求 + 本地完成判定、协议校验、姿势骨架、风格/模式提示词）保持原版。

## 构建

`.github/workflows/build-ios.yml` 在 macOS-15 runner 上执行：

```bash
npm ci
npx expo prebuild --platform ios --no-install --clean
cd ios && pod install
xcodebuild -workspace DramaCam.xcworkspace -scheme DramaCam -configuration Release \
  -sdk iphoneos CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" build
```

产物 `DramaCam-unsigned.ipa` 为未签名 IPA，作为 Actions artifact 上传。

## 已知限制

- 原仓库的 Android 原生模块（camera-tuning、app-installer）只在 Android 构建，iOS 上自动降级为系统默认参数（无手动白平衡/对比度、无 APK 更新）。
- iOS 模拟器不支持相机；需要真机测试。
- 数字变焦在 iOS 上仍使用统一的 `digitalZoomFactor` 裁剪逻辑，与 Android 行为一致；如果真机上发现预览与成片裁切不一致，需要按 iOS `expo-camera` 的 `zoom` prop 重新校准。

## License

MIT，保留原仓库 LICENSE 与版权声明。
