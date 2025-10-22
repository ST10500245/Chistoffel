# Christoffel Menu — Expo migration helper

This repository contains a web React app and added minimal Expo configuration so you can run a native preview in Expo Go.

What I added
- `package.json` — scripts to start Expo and basic dependencies (you'll need to run npm install).
- `app.json` — Expo manifest.
- `tsconfig.json` — TypeScript settings for VS Code / Expo.
- `App.native.tsx` — minimal React Native entry that shows sample items. This is intentionally small so you can get started in Expo Go quickly.

Important notes
- The existing UI components under `components/` are built for web (use HTML, Tailwind classes, etc.). Running them in React Native requires porting them to use React Native primitives (`View`, `Text`, `Image`, Stylesheets) and removing web-only libraries.
- For a fast native preview, use `App.native.tsx`. For web, keep using `App.tsx`.

Quick start (PowerShell)

1. Install dependencies:

```powershell
npm install
```

2. Start Expo (Metro) and open Expo Dev Tools:

```powershell
npm start
```

Upgrade to Expo SDK 54 (recommended)

If you want to perform the official upgrade flow (this will update packages and config automatically), run the Expo upgrade command. Run these in PowerShell from the project root.

```powershell
# Install the Expo CLI runner (optional but recommended)
npx expo --version; if ($LASTEXITCODE -ne 0) { npm i -g expo-cli }

# Run the interactive upgrade helper which suggests compatible versions
npx expo upgrade 54.0.0

# Install remaining dependencies
npm install
```

Notes:
- The `npx expo upgrade` command will attempt to update `package.json` and native configs. Review changes before committing.
- After upgrading, run `npm start` and test on Expo Go. If native builds are required, follow the prompts or run `npm run android` / `npm run ios`.

Final checklist to complete the upgrade:

1. Commit or stash your changes: `git add -A; git commit -m "pre-upgrade backup"`
2. Run the interactive upgrade: `npx expo upgrade 54.0.0`
3. Install dependencies: `npm install`
4. Clear Metro cache and start: `expo start -c`
5. Run and test on device/emulator: `npm run android` / `npm run ios`

If you want me to apply the `npx expo upgrade` changes and adjust other packages to match SDK 54 automatically, tell me to proceed and I'll run the edits and validation steps in the repository.

3. Open the project in Expo Go (mobile):
- Scan the QR code shown in the Expo Dev Tools or in the terminal.

4. Run on Android/iOS simulators (requires native toolchains):

```powershell
npm run android
npm run ios
```

Porting next steps
- Convert components under `components/` to React Native.
- Replace Tailwind classes with StyleSheet or a RN-tailwind solution.
- Use `react-native-svg` or `@expo/vector-icons` instead of `lucide-react` for icons in native.
