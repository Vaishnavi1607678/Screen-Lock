package com.pause.screenlocker

import android.app.Activity
import android.content.Context
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.widget.Button
import android.widget.TextView

class LockActivity : Activity() {
    companion object { const val EXTRA_BLOCKED_APP = "blocked_app" }
    private val prefs by lazy { getSharedPreferences("pause", Context.MODE_PRIVATE) }
    private val handler = Handler(Looper.getMainLooper())

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_lock)
        window.decorView.systemUiVisibility = 5894 // immersive sticky
        findViewById<Button>(R.id.focusButton).setOnClickListener { finishAndRemoveTask() }
        findViewById<Button>(R.id.intentButton).setOnClickListener { grantUnlock("Five intentional minutes unlocked.") }
        findViewById<Button>(R.id.earnButton).setOnClickListener { earnUnlock() }
    }

    private fun grantUnlock(message: String) {
        prefs.edit().putLong("temporary_unlock_until", System.currentTimeMillis() + 5 * 60_000).apply()
        findViewById<TextView>(R.id.lockMessage).text = message
        handler.postDelayed({ finishAndRemoveTask() }, 800)
    }

    private fun earnUnlock() {
        findViewById<TextView>(R.id.lockMessage).text = "Take 10 calm breaths. Your five-minute unlock is ready in 20 seconds."
        handler.postDelayed({ grantUnlock("You earned it. Five intentional minutes unlocked.") }, 20_000)
    }

    override fun onBackPressed() { moveTaskToBack(true) }
}
