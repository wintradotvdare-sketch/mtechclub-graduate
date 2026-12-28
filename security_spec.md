# MTech Club Lagos — Firestore Security Specification

## 1. Data Invariants
1. **Strict PII Isolation**: Documents in `/registrations/{registrationId}` contain personal contact details (`email`, `phone`, `fullName`, `school`). No unauthenticated user or non-admin signed-in user may `get`, `list`, `update`, or `delete` any registration document.
2. **Public Submission Integrity**: Public visitors may `create` a document in `/registrations/{registrationId}` ONLY if:
   - `registrationId` matches `^[a-zA-Z0-9_\-]+$` and length `<= 128`.
   - Exact schema keys match required+allowed allowlist (`hasAll` + `hasOnly`).
   - Initial `status` is strictly `'new'`.
   - Initial `adminNotes` is strictly `''`.
   - `createdAt == request.time` and `updatedAt == request.time`.
   - All string fields obey strict min/max lengths and regex patterns.
   - `studentLevel`, `preferredProgram`, and `inquiryType` match blueprint enums verbatim.
3. **Immutable Submission Fields**: On admin `update`, only `status`, `adminNotes`, and `updatedAt` may change; `createdAt` and all applicant fields are immutable, and `updatedAt == request.time`.
4. **Verified Admin Access**: `isAdmin()` requires `request.auth != null` AND either:
   - existence of `/admins/$(request.auth.uid)` OR
   - `request.auth.token.email_verified == true && request.auth.token.email == 'wintradotvdare@gmail.com'`.
5. **No Self-Promoted Admins**: Client SDKs cannot `create`, `update`, or `delete` `/admins/{adminId}`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Shadow Field Injection on Create**: Valid registration + extra field `"isVerified": true`.
2. **Status Escalation on Create**: Valid registration with `"status": "enrolled"`.
3. **Admin Notes Injection on Create**: Valid registration with `"adminNotes": "Auto-approved"`.
4. **Fake Timestamp on Create**: Valid registration with client-supplied `"createdAt": "2025-01-01T00:00:00Z"`.
5. **Invalid Program Enum**: `"preferredProgram": "Hacking 101"`.
6. **Oversized Message (Denial of Wallet)**: `"message"` with 2,500 characters (`> 1500`).
7. **Invalid Email Format**: `"email": "not-an-email"`.
8. **Path ID Poisoning**: Creating `/registrations/bad$id!with*symbols` or 200-char ID.
9. **Unauthorized Public List**: Unauthenticated `list` on `/registrations`.
10. **Non-Admin Signed-In Read**: Signed-in non-admin `get` / `list` on `/registrations`.
11. **Admin Email Spoof**: Signed-in user with `email: "wintradotvdare@gmail.com"` and `email_verified: false`.
12. **Self-Admin Privilege Escalation**: Signed-in user attempting `create` on `/admins/{ownUid}`.

## 3. Verification Matrix
- `DRAFT_firestore.rules` audited via `@firebase/eslint-plugin-security-rules`.
- Final rules written to `firestore.rules` covering default-deny catch-all, `/registrations/{registrationId}`, and `/admins/{adminId}`.
