package com.capacitorjs.plugins.bazaarupdater;

import android.content.Context;
import android.util.Log;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import ir.cafebazaar.bazaarupdater.BazaarUpdater;
import ir.cafebazaar.bazaarupdater.BazaarAutoUpdater;
import ir.cafebazaar.bazaarupdater.UpdateResult;
import ir.cafebazaar.bazaarupdater.AutoUpdateResult;

@CapacitorPlugin(name = "BazaarUpdater")
public class BazaarUpdaterPlugin extends Plugin {

    private static final String TAG = "BazaarUpdaterPlugin";

    @PluginMethod
    public void checkForUpdates(PluginCall call) {
        Context context = getContext();
        
        BazaarUpdater.getLastUpdateState(context, result -> {
            JSObject response = new JSObject();
            
            if (result.isAlreadyUpdated()) {
                response.put("state", "alreadyUpdated");
            } else if (result.isUpdateNeeded()) {
                response.put("state", "needUpdate");
                response.put("targetVersionCode", result.getTargetVersionCode());
            } else {
                response.put("state", "error");
                if (result.getError() != null) {
                    response.put("errorMessage", result.getError().getMessage());
                } else {
                    response.put("errorMessage", "Unknown error occurred");
                }
            }
            
            call.resolve(response);
        });
    }

    @PluginMethod
    public void updateApplication(PluginCall call) {
        Context context = getContext();
        
        try {
            BazaarUpdater.updateApplication(context);
            call.resolve();
        } catch (Exception e) {
            Log.e(TAG, "Error updating application", e);
            call.reject("Failed to update application: " + e.getMessage());
        }
    }

    @PluginMethod
    public void checkAutoUpdateState(PluginCall call) {
        Context context = getContext();
        
        BazaarAutoUpdater.getLastAutoUpdateState(context, result -> {
            JSObject response = new JSObject();
            
            if (result.getError() != null) {
                response.put("enabled", false);
                response.put("errorMessage", result.getError().getMessage());
            } else {
                response.put("enabled", result.isEnable());
            }
            
            call.resolve(response);
        });
    }

    @PluginMethod
    public void enableAutoUpdate(PluginCall call) {
        Context context = getContext();
        
        try {
            BazaarAutoUpdater.enableAutoUpdate(context);
            call.resolve();
        } catch (Exception e) {
            Log.e(TAG, "Error enabling auto update", e);
            call.reject("Failed to enable auto update: " + e.getMessage());
        }
    }
}
