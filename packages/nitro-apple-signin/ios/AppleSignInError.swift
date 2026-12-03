internal import AuthenticationServices
internal import Foundation

/// A failure reported to JavaScript.
///
/// Nitro passes only `String(describing:)` of a Swift error to JavaScript, so the description starts with
/// a `[CODE]` tag that `getAppleSignInErrorCode` reads back.
struct AppleSignInError: Error, CustomStringConvertible {
  let code: String
  let message: String

  var description: String {
    return "[\(code)] \(message)"
  }

  static let noPresenter = AppleSignInError(
    code: "NO_PRESENTER",
    message: "No foreground window can present the Apple sign-in sheet."
  )

  static let inProgress = AppleSignInError(
    code: "IN_PROGRESS",
    message: "Another Apple sign-in is already running."
  )

  static func signInFailed(_ error: ASAuthorizationError) -> AppleSignInError {
    // AuthenticationServices reports a missing entitlement or Apple ID only as `unknown`.
    let hint =
      error.code == .unknown
      ? " Check that the app has the Sign in with Apple capability and the device is signed in to an Apple ID."
      : ""
    return signInFailed(message: "\(error.localizedDescription) (ASAuthorizationError \(error.code.rawValue)).\(hint)")
  }

  static func signInFailed(message: String) -> AppleSignInError {
    return AppleSignInError(code: "SIGN_IN_FAILED", message: message)
  }

  static func credentialStateFailed(_ error: any Error) -> AppleSignInError {
    return credentialStateFailed(message: error.localizedDescription)
  }

  static func credentialStateFailed(message: String) -> AppleSignInError {
    return AppleSignInError(code: "CREDENTIAL_STATE_FAILED", message: message)
  }
}
