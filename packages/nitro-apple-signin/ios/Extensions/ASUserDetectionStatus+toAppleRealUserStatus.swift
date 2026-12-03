internal import AuthenticationServices

extension ASUserDetectionStatus {
  func toAppleRealUserStatus() -> AppleRealUserStatus {
    switch self {
    case .likelyReal:
      return .likelyreal
    case .unknown:
      return .unknown
    case .unsupported:
      return .unsupported
    @unknown default:
      // A status added after this package treats the user like `unknown`, as Apple advises for unclear cases.
      return .unknown
    }
  }
}
