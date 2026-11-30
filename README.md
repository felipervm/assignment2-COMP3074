# Pay Calculator

COMP3074 Assignment 2. Enter hours worked, hourly rate, and tax rate, then tap Calculate pay. Enter 15 for a tax rate of 15%. The first 40 hours use the regular rate. Extra hours use 1.5 times that rate. Tax is calculated on regular pay.

## Run on Android

1. Start the Android emulator.
2. Run `npm install` to install the libraries.
3. Run `npm run android` to open the app in Expo Go.

## App files

- [src/app/index.tsx](src/app/index.tsx) shows the inputs, validation message, and pay results.
- [src/utils/pay.ts](src/utils/pay.ts) checks the inputs and calculates regular pay, overtime, total pay, and tax.
- [src/app/_layout.tsx](src/app/_layout.tsx) sets up the drawer menu.
- [src/app/about.tsx](src/app/about.tsx) shows my name and student ID.

## Project files

- `app.json` sets the app name, icons, splash screen, and other Expo options.
- `package.json` lists the libraries and commands. `package-lock.json` records the exact versions npm installed.
- `tsconfig.json` sets the TypeScript options. Expo generates `expo-env.d.ts` so TypeScript can find Expo's types.
- `eslint.config.js` sets the rules used by `npm run lint`.
- `.gitignore` lists local and generated files Git should skip.
- `assets/` holds the app icons and splash image. `assets/expo.icon/icon.json` describes the layers of the iOS icon.
- `scripts/reset-project.js` is the Expo starter reset script. It replaces the current app source with a blank starter.
- `.expo/` stores local Expo data. npm installs the libraries in `node_modules/`.
- `.idea/` holds Android Studio settings. `.vscode/settings.json` holds editor settings and `.vscode/extensions.json` lists suggested extensions.
- `LICENSE` contains the project's license.
