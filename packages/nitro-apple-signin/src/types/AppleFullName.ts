import type { AppleCredential } from './AppleCredential'

/**
 * The name a user shared with this app.
 *
 * @see {@linkcode AppleCredential.fullName}
 */
export interface AppleFullName {
  /** The given (first) name. */
  givenName?: string
  /** The middle name. */
  middleName?: string
  /** The family (last) name. */
  familyName?: string
  /** The nickname. */
  nickname?: string
  /** The name prefix, such as `Dr.`. */
  namePrefix?: string
  /** The name suffix, such as `Jr.`. */
  nameSuffix?: string
}
