internal import AuthenticationServices

extension AppleAuthorization: ASAuthorizationControllerDelegate {
  func authorizationController(
    controller: ASAuthorizationController,
    didCompleteWithAuthorization authorization: ASAuthorization
  ) {
    guard let credential = authorization.credential as? ASAuthorizationAppleIDCredential else {
      finish(.failure(AppleSignInError.signInFailed(message: "Apple returned a credential that is not an Apple ID.")))
      return
    }
    finish(.success(credential))
  }

  func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: any Error) {
    finish(.failure(error))
  }
}
