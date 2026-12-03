internal import AuthenticationServices

extension ASAuthorizationAppleIDProvider.CredentialState {
  /// Converts the state, throwing `CREDENTIAL_STATE_FAILED` for a state added after this package.
  func toAppleCredentialState() throws -> AppleCredentialState {
    switch self {
    case .authorized:
      return .authorized
    case .revoked:
      return .revoked
    case .notFound:
      return .notfound
    case .transferred:
      return .transferred
    @unknown default:
      throw AppleSignInError.credentialStateFailed(message: "Apple reported an unknown credential state \(rawValue).")
    }
  }
}
