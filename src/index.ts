import { registerPlugin } from '@capacitor/core';

import type { PluginListenerHandle } from '@capacitor/core';

export interface BazaarUpdaterPlugin {
    /**
     * Check if there are any updates available for your application on Bazaar
     */
    checkForUpdates(): Promise<UpdateResult>;

    /**
     * Update the application when a new version is available on Bazaar
     */
    updateApplication(): Promise<void>;

    /**
     * Check whether Auto Update is enabled for your application in Bazaar
     */
    checkAutoUpdateState(): Promise<AutoUpdateResult>;

    /**
     * Enable Auto Update for your application
     */
    enableAutoUpdate(): Promise<void>;

    /**
     * Add listener for update events
     */
    addListener(
        eventName: 'updateAvailable',
        listenerFunc: (data: UpdateAvailableEvent) => void,
    ): Promise<PluginListenerHandle> & PluginListenerHandle;

    /**
     * Remove all listeners for this plugin.
     */
    removeAllListeners(): Promise<void>;
}

export interface UpdateResult {
    /**
     * The update state
     */
    state: 'alreadyUpdated' | 'needUpdate' | 'error';

    /**
     * Target version code (only available when state is 'needUpdate')
     */
    targetVersionCode?: number;

    /**
     * Error message (only available when state is 'error')
     */
    errorMessage?: string;
}

export interface AutoUpdateResult {
    /**
     * Whether auto update is enabled
     */
    enabled: boolean;

    /**
     * Error message (only available when there's an error)
     */
    errorMessage?: string;
}

export interface UpdateAvailableEvent {
    /**
     * Target version code of the available update
     */
    targetVersionCode: number;
}

const BazaarUpdater = registerPlugin<BazaarUpdaterPlugin>('BazaarUpdater', {
    web: () => import('./web').then(m => new m.BazaarUpdaterWeb()),
});

export * from './definitions';
export { BazaarUpdater };
