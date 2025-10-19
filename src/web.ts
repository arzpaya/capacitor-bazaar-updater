import { WebPlugin } from '@capacitor/core';

import type {
    BazaarUpdaterPlugin,
    UpdateResult,
    AutoUpdateResult,
    UpdateAvailableEvent,
    PluginListenerHandle
} from './definitions';

export class BazaarUpdaterWeb extends WebPlugin implements BazaarUpdaterPlugin {
    async checkForUpdates(): Promise<UpdateResult> {
        console.warn('BazaarUpdater: checkForUpdates is not supported on web platform');
        return {
            state: 'error',
            errorMessage: 'BazaarUpdater is not supported on web platform'
        };
    }

    async updateApplication(): Promise<void> {
        console.warn('BazaarUpdater: updateApplication is not supported on web platform');
        throw new Error('BazaarUpdater is not supported on web platform');
    }

    async checkAutoUpdateState(): Promise<AutoUpdateResult> {
        console.warn('BazaarUpdater: checkAutoUpdateState is not supported on web platform');
        return {
            enabled: false,
            errorMessage: 'BazaarUpdater is not supported on web platform'
        };
    }

    async enableAutoUpdate(): Promise<void> {
        console.warn('BazaarUpdater: enableAutoUpdate is not supported on web platform');
        throw new Error('BazaarUpdater is not supported on web platform');
    }

    async addListener(
        eventName: 'updateAvailable',
        listenerFunc: (data: UpdateAvailableEvent) => void,
    ): Promise<PluginListenerHandle> & PluginListenerHandle {
        console.warn('BazaarUpdater: addListener is not supported on web platform');
        return {
            remove: async () => {
                console.warn('BazaarUpdater: remove listener is not supported on web platform');
            }
        };
    }
}
