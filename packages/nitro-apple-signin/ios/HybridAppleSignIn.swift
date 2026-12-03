internal import AuthenticationServices
internal import Foundation
internal import NitroModules
internal import UIKit

private typealias SignInPromise = Promise___NitroAppleSignIn__SwiftContainer_swift__Optional___NitroAppleSignIn__AppleCredential_

final class HybridAppleSignIn: HybridAppleSignInSpec {
  /// The sign-in whose sheet is showing. Holding it keeps the controller's weakly held delegate alive,
  /// and a non-`nil` value rejects concurrent calls with `IN_PROGRESS`.
  @MainActor private static var running: AppleAuthorization?

  static func isSupported() throws -> Bool {
    // AuthenticationServices offers Sign in with Apple on every iOS version this package supports.
    return true
  }

  static func signIn(options: AppleSignInOptions?) throws -> any Promise<AppleCredential?> {
    let promise = SignInPromise.pending()
    // AuthenticationServices presents its sheet and calls its delegate on the main thread.
    DispatchQueue.main.async {
      MainActor.assumeIsolated { start(options, promise) }
    }
    return promise
  }

  static func getCredentialState(userId: String) throws -> any Promise<AppleCredentialState> {
    return .async {
      let state: ASAuthorizationAppleIDProvider.CredentialState
      do {
        state = try await ASAuthorizationAppleIDProvider().credentialState(forUserID: userId)
      } catch {
        throw AppleSignInError.credentialStateFailed(error)
      }
      return try state.toAppleCredentialState()
    }
  }

  @MainActor
  private static func start(_ options: AppleSignInOptions?, _ promise: SignInPromise) {
    guard running == nil else {
      return promise.reject(error: AppleSignInError.inProgress)
    }
    guard let anchor = UIApplication.shared.topViewController?.view.window else {
      return promise.reject(error: AppleSignInError.noPresenter)
    }
    let request = options?.toAppleIDRequest() ?? ASAuthorizationAppleIDProvider().createRequest()
    let authorization = AppleAuthorization(request: request, anchor: anchor) { result in
      running = nil
      switch result {
      case .success(let credential):
        do {
          promise.resolve(result: try credential.toAppleCredential())
        } catch {
          promise.reject(error: error)
        }
      case .failure(let error as ASAuthorizationError) where error.code == .canceled:
        promise.resolve(result: nil)
      case .failure(let error as ASAuthorizationError):
        promise.reject(error: AppleSignInError.signInFailed(error))
      case .failure(let error):
        promise.reject(error: error)
      }
    }
    running = authorization
    authorization.perform()
  }
}
