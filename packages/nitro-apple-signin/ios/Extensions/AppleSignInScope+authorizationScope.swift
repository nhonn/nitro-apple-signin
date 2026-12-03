internal import AuthenticationServices

extension AppleSignInScope {
  /// The AuthenticationServices scope that asks for this data.
  var authorizationScope: ASAuthorization.Scope {
    switch self {
    case .fullname:
      return .fullName
    case .email:
      return .email
    }
  }
}
