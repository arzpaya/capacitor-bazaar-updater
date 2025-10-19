# Capacitor BazaarUpdater Plugin

A Capacitor plugin that provides access to the BazaarUpdater Android SDK for checking and managing app updates on Bazaar (Iranian app store).

## Installation

### 1. Install the plugin

```bash
npm install capacitor-bazaar-updater
```

### 2. Add to your Capacitor project

```bash
npx cap sync
```

### 3. Android Setup

Add the JitPack repository to your `android/app/build.gradle`:

```gradle
allprojects {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://jitpack.io' }
    }
}
```

## Usage

### Import the plugin

```typescript
import { BazaarUpdater } from 'capacitor-bazaar-updater';
```

### Check for Updates

```typescript
import { BazaarUpdater } from 'capacitor-bazaar-updater';

async function checkForUpdates() {
  try {
    const result = await BazaarUpdater.checkForUpdates();
    
    switch (result.state) {
      case 'alreadyUpdated':
        console.log('App is already up to date');
        break;
      case 'needUpdate':
        console.log(`Update available! Version: ${result.targetVersionCode}`);
        // Show update dialog to user
        break;
      case 'error':
        console.error('Error checking for updates:', result.errorMessage);
        break;
    }
  } catch (error) {
    console.error('Failed to check for updates:', error);
  }
}
```

### Update Application

```typescript
async function updateApp() {
  try {
    await BazaarUpdater.updateApplication();
    console.log('Update initiated');
  } catch (error) {
    console.error('Failed to update app:', error);
  }
}
```

### Auto Update Management

#### Check Auto Update State

```typescript
async function checkAutoUpdateState() {
  try {
    const result = await BazaarUpdater.checkAutoUpdateState();
    
    if (result.errorMessage) {
      console.error('Error checking auto update state:', result.errorMessage);
    } else {
      console.log('Auto update enabled:', result.enabled);
    }
  } catch (error) {
    console.error('Failed to check auto update state:', error);
  }
}
```

#### Enable Auto Update

```typescript
async function enableAutoUpdate() {
  try {
    await BazaarUpdater.enableAutoUpdate();
    console.log('Auto update enabled');
  } catch (error) {
    console.error('Failed to enable auto update:', error);
  }
}
```

### Complete Example

Here's a complete example of how to integrate the plugin in your Quasar/Capacitor app:

```typescript
// In your Vue component or service
import { BazaarUpdater } from 'capacitor-bazaar-updater';

export class UpdateService {
  async checkAndHandleUpdates() {
    try {
      // Check for updates
      const updateResult = await BazaarUpdater.checkForUpdates();
      
      if (updateResult.state === 'needUpdate') {
        // Show update dialog to user
        const shouldUpdate = await this.showUpdateDialog(updateResult.targetVersionCode);
        
        if (shouldUpdate) {
          await BazaarUpdater.updateApplication();
        }
      } else if (updateResult.state === 'error') {
        console.error('Update check failed:', updateResult.errorMessage);
      }
      
      // Check auto update state
      const autoUpdateResult = await BazaarUpdater.checkAutoUpdateState();
      if (!autoUpdateResult.errorMessage && !autoUpdateResult.enabled) {
        // Optionally enable auto update
        await BazaarUpdater.enableAutoUpdate();
      }
      
    } catch (error) {
      console.error('Update service error:', error);
    }
  }
  
  private async showUpdateDialog(versionCode: number): Promise<boolean> {
    // Implement your update dialog logic here
    // Return true if user wants to update, false otherwise
    return confirm(`A new version (${versionCode}) is available. Do you want to update?`);
  }
}
```

## API Reference

### Methods

#### `checkForUpdates()`

Check if there are any updates available for your application on Bazaar.

**Returns:** `Promise<UpdateResult>`

#### `updateApplication()`

Update the application when a new version is available on Bazaar.

**Returns:** `Promise<void>`

#### `checkAutoUpdateState()`

Check whether Auto Update is enabled for your application in Bazaar.

**Returns:** `Promise<AutoUpdateResult>`

#### `enableAutoUpdate()`

Enable Auto Update for your application.

**Returns:** `Promise<void>`

### Interfaces

#### `UpdateResult`

```typescript
interface UpdateResult {
  state: 'alreadyUpdated' | 'needUpdate' | 'error';
  targetVersionCode?: number;  // Only available when state is 'needUpdate'
  errorMessage?: string;       // Only available when state is 'error'
}
```

#### `AutoUpdateResult`

```typescript
interface AutoUpdateResult {
  enabled: boolean;
  errorMessage?: string;  // Only available when there's an error
}
```

## Important Notes

### Platform Support

- **Android**: Full support with BazaarUpdater SDK
- **iOS**: Not supported (Bazaar is Android-only)
- **Web**: Not supported (returns error messages)

### Requirements

- **Bazaar Version**: Auto update feature requires Bazaar version 26.2.0 or higher
- **Package Name**: Ensure the package name in your source code exactly matches the one used in the published app
- **Signature**: The app must be signed with the same key as the published version

### Auto Update Feature

The auto update feature allows Bazaar to:
- Check for application updates daily
- Automatically download and install updates (if Bazaar is the update owner)
- Only works when the app is published on Bazaar

## Troubleshooting

### Common Issues

1. **"BazaarUpdater is not supported on web platform"**
   - This is expected behavior. The plugin only works on Android devices.

2. **Update check fails**
   - Ensure your app is published on Bazaar
   - Verify the package name matches exactly
   - Check that the app is signed with the correct key

3. **Auto update not working**
   - Requires Bazaar version 26.2.0 or higher
   - Ensure Bazaar is the update owner of your app

## License

Apache-2.0

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
