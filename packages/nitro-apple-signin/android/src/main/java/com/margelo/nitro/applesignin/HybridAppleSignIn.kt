package com.margelo.nitro.applesignin

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.Promise

/** Apple offers no native Sign in with Apple on Android, so every operation reports `NOT_SUPPORTED`. */
@Keep
@DoNotStrip
class HybridAppleSignIn : HybridAppleSignInSpec() {
  companion object : HybridAppleSignInSpec.Companion {
    override fun isSupported(): Boolean = false

    override fun signIn(options: AppleSignInOptions?): Promise<AppleCredential?> =
      Promise.rejected(AppleSignInException.notSupported())

    override fun getCredentialState(userId: String): Promise<AppleCredentialState> =
      Promise.rejected(AppleSignInException.notSupported())
  }
}
