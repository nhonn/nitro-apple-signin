internal import Foundation

extension PersonNameComponents {
  /// The shared name, or `nil` when every component is empty. Apple returns empty components after the first sign-in.
  func toAppleFullName() -> AppleFullName? {
    let name = AppleFullName(
      givenName: givenName,
      middleName: middleName,
      familyName: familyName,
      nickname: nickname,
      namePrefix: namePrefix,
      nameSuffix: nameSuffix
    )
    let components = [givenName, middleName, familyName, nickname, namePrefix, nameSuffix]
    return components.contains { $0?.isEmpty == false } ? name : nil
  }
}
