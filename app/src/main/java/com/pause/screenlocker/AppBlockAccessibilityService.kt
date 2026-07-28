package com.pause.screenlocker

import android.accessibilityservice.AccessibilityService
import android.content.Context
import android.content.Intent
import android.view.accessibility.AccessibilityEvent

class AppBlockAccessibilityService : AccessibilityService() {
    private var lastPackage: String? = null
    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        if (event?.eventType != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return
        val packageName = event.packageName?.toString() ?: return
        if (packageName == this.packageName || packageName == "com.android.systemui") return
        if (packageName == lastPackage) return
        lastPackage = packageName
        val prefs = getSharedPreferences("pause", Context.MODE_PRIVATE)
        if (!prefs.getBoolean(packageName, false)) return
        if (System.currentTimeMillis() < prefs.getLong("temporary_unlock_until", 0L)) return
        startActivity(Intent(this, LockActivity::class.java).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            putExtra(LockActivity.EXTRA_BLOCKED_APP, packageName)
        })
    }
    override fun onInterrupt() = Unit
}
