import Foundation
import Capacitor

/**
 * Please read the Capacitor iOS Plugin Development Guide
 * here: https://capacitorjs.com/docs/plugins/ios
 */
@objc(BazaarUpdaterPlugin)
public class BazaarUpdaterPlugin: CAPPlugin {
    private let implementation = BazaarUpdater()

    @objc func checkForUpdates(_ call: CAPPluginCall) {
        // BazaarUpdater is Android-specific, so we return an error on iOS
        call.reject("BazaarUpdater is not supported on iOS platform")
    }

    @objc func updateApplication(_ call: CAPPluginCall) {
        // BazaarUpdater is Android-specific, so we return an error on iOS
        call.reject("BazaarUpdater is not supported on iOS platform")
    }

    @objc func checkAutoUpdateState(_ call: CAPPluginCall) {
        // BazaarUpdater is Android-specific, so we return an error on iOS
        call.reject("BazaarUpdater is not supported on iOS platform")
    }

    @objc func enableAutoUpdate(_ call: CAPPluginCall) {
        // BazaarUpdater is Android-specific, so we return an error on iOS
        call.reject("BazaarUpdater is not supported on iOS platform")
    }
}
