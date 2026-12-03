package com.margelo.nitro.applesignin

/**
 * A failure reported to JavaScript.
 *
 * fbjni sends `toString()` and the stack trace of a Kotlin exception to JavaScript,
 * so `toString()` starts with a `[CODE]` tag that `getAppleSignInErrorCode` reads back.
 */
internal class AppleSignInException(
  val code: String,
  message: String,
) : Exception(message) {
  override fun toString(): String = "[$code] $message"

  companion object {
    fun notSupported(): AppleSignInException =
      AppleSignInException("NOT_SUPPORTED", "Android has no native Sign in with Apple. Check AppleSignIn.isSupported().")
  }
}
