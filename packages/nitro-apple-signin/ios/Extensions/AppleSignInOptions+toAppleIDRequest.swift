internal import AuthenticationServices

extension AppleSignInOptions {
  /// The AuthenticationServices request asking for these scopes, nonce and state.
  func toAppleIDRequest() -> ASAuthorizationAppleIDRequest {
    let request = ASAuthorizationAppleIDProvider().createRequest()
    request.requestedScopes = scopes?.map { $0.authorizationScope } ?? []
    // Apple puts the request's nonce into the ID token verbatim; the SHA-256 hash keeps the raw value secret.
    request.nonce = nonce?.sha256Hex
    request.state = state
    return request
  }
}
