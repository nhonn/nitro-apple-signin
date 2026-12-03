internal import AuthenticationServices
internal import Foundation

extension ASAuthorizationAppleIDCredential {
  /// Converts the credential, throwing `SIGN_IN_FAILED` when Apple left out a token.
  func toAppleCredential() throws -> AppleCredential {
    guard let identityToken = identityToken.flatMap({ String(data: $0, encoding: .utf8) }) else {
      throw AppleSignInError.signInFailed(message: "Apple returned no identity token.")
    }
    guard let authorizationCode = authorizationCode.flatMap({ String(data: $0, encoding: .utf8) }) else {
      throw AppleSignInError.signInFailed(message: "Apple returned no authorization code.")
    }
    return AppleCredential(
      user: user,
      identityToken: identityToken,
      authorizationCode: authorizationCode,
      email: email,
      fullName: fullName?.toAppleFullName(),
      realUserStatus: realUserStatus.toAppleRealUserStatus(),
      state: state
    )
  }
}
