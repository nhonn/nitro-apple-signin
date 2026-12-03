internal import CryptoKit
internal import Foundation

extension String {
  /// The lowercase hexadecimal SHA-256 digest of the UTF-8 bytes.
  var sha256Hex: String {
    let digest = SHA256.hash(data: Data(utf8))
    return digest.map { String(format: "%02x", $0) }.joined()
  }
}
