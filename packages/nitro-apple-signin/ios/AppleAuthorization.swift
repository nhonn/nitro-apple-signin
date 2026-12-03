internal import AuthenticationServices
internal import Foundation

/// Runs one `ASAuthorizationController` request and reports its outcome to `completion` exactly once.
///
/// Created and performed on the main thread, where AuthenticationServices also calls the delegate.
/// The caller keeps it alive until `completion` runs, since the controller holds its delegate weakly.
final class AppleAuthorization: NSObject {
  private let controller: ASAuthorizationController
  /// The window that presents the sign-in sheet.
  let anchor: ASPresentationAnchor
  private var completion: ((Result<ASAuthorizationAppleIDCredential, any Error>) -> Void)?

  init(
    request: ASAuthorizationAppleIDRequest,
    anchor: ASPresentationAnchor,
    completion: @escaping (Result<ASAuthorizationAppleIDCredential, any Error>) -> Void
  ) {
    self.controller = ASAuthorizationController(authorizationRequests: [request])
    self.anchor = anchor
    self.completion = completion
    super.init()
    controller.delegate = self
    controller.presentationContextProvider = self
  }

  /// Shows Apple's sign-in sheet. A failure carries the `ASAuthorizationError` that AuthenticationServices reports.
  func perform() {
    controller.performRequests()
  }

  /// Reports the outcome once; AuthenticationServices calls exactly one delegate method per run.
  func finish(_ result: Result<ASAuthorizationAppleIDCredential, any Error>) {
    let completion = self.completion
    self.completion = nil
    completion?(result)
  }
}
