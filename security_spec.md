# Security Specification (JFT-Basic CBT & VVIP Registration)

## 1. Data Invariants
1. Admin operations (`list` all `vvip_accounts`, approve/reject pending emails, create/update/delete `jft_folders` and `questions`) are restricted to verified Google Admin emails (`dikajepang9@gmail.com` or `handikamulyadi523@gmail.com`) with `request.auth.token.email_verified == true`.
2. Participant email registration (`create` on `/vvip_accounts/{accountId}`) MUST always initialize with `status == 'pending'` and `jpId == ''`. A participant cannot self-approve (`status == 'approved'`) or self-assign a `jpId` on creation.
3. All document IDs (`accountId`, `folderId`, `questionId`, `chunkId`) must satisfy `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars).
4. Participants cannot list all `vvip_accounts` (`allow list: if isAdmin();`), preventing scraping of other users' PII.
5. Participants may only update an approved account to finalize their KTP identity & `jpId` once (`existing().status == 'approved' && existing().jpId == ''`), or update their `online`/`lastSeen` presence when already active (`existing().jpId != ''`), without changing `email`, `status`, or `jpId`.
6. All strings have explicit `.size()` bounds and arrays have `.size() <= 10` bounds.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated `list` on `/vvip_accounts` -> DENIED.
2. Unauthenticated `create` on `/vvip_accounts/{id}` with `status: 'approved'` -> DENIED.
3. Unauthenticated `create` on `/vvip_accounts/{id}` with pre-filled `jpId: 'JP1234567'` -> DENIED.
4. Unauthenticated `create` on `/vvip_accounts/{id}` with an extra shadow field `isAdmin: true` -> DENIED.
5. Unauthenticated `update` on `/vvip_accounts/{id}` trying to change `status` from `'pending'` to `'approved'` -> DENIED.
6. Unauthenticated `update` on `/vvip_accounts/{id}` trying to overwrite an existing `jpId` -> DENIED.
7. Unauthenticated `update` on `/vvip_accounts/{id}` trying to alter `email` -> DENIED.
8. Non-admin Google user `create`/`update`/`delete` on `/jft_folders/{folderId}` -> DENIED.
9. Non-admin Google user `create`/`update`/`delete` on `/jft_folders/{folderId}/questions/{questionId}` -> DENIED.
10. Oversized `accountId` (> 128 chars) or invalid characters in ID -> DENIED.
11. Spoofed admin email with `email_verified: false` -> DENIED.
12. Unknown collection `/arbitrary_col/{docId}` read or write -> DENIED.
