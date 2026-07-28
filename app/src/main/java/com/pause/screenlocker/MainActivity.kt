package com.pause.screenlocker

import android.accessibilityservice.AccessibilityServiceInfo
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import android.view.accessibility.AccessibilityManager
import android.widget.Button
import android.widget.CheckBox
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    private val prefs by lazy { getSharedPreferences("pause", Context.MODE_PRIVATE) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        findViewById<Button>(R.id.accessibilityButton).setOnClickListener {
            startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS))
        }
        findViewById<Button>(R.id.usageButton).setOnClickListener {
            startActivity(Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS))
        }
        findViewById<Button>(R.id.saveAppsButton).setOnClickListener { saveApps() }
    }

    override fun onResume() { super.onResume(); loadApps(); updateStatus() }

    private fun loadApps() {
        findViewById<CheckBox>(R.id.instagram).isChecked = prefs.getBoolean("com.instagram.android", true)
        findViewById<CheckBox>(R.id.youtube).isChecked = prefs.getBoolean("com.google.android.youtube", true)
        findViewById<CheckBox>(R.id.tiktok).isChecked = prefs.getBoolean("com.zhiliaoapp.musically", true)
    }

    private fun saveApps() {
        prefs.edit()
            .putBoolean("com.instagram.android", findViewById<CheckBox>(R.id.instagram).isChecked)
            .putBoolean("com.google.android.youtube", findViewById<CheckBox>(R.id.youtube).isChecked)
            .putBoolean("com.zhiliaoapp.musically", findViewById<CheckBox>(R.id.tiktok).isChecked)
            .apply()
        updateStatus("Your boundaries are saved.")
    }

    private fun updateStatus(saved: String? = null) {
        val enabled = (getSystemService(ACCESSIBILITY_SERVICE) as AccessibilityManager)
            .getEnabledAccessibilityServiceList(AccessibilityServiceInfo.FEEDBACK_ALL_MASK)
            .any { it.resolveInfo.serviceInfo.packageName == packageName }
        findViewById<TextView>(R.id.statusText).text = saved ?: if (enabled)
            "App blocker is on. Pause will intercept your selected apps."
        else "Enable the Pause app blocker in Android settings to turn on protection."
    }
}
