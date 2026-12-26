The app's release signing key is kept here only in locked (AES-256) form, as release.keystore.enc.
The first build makes it and locks it with the SIGNING_PASSWORD secret; every later build unlocks it
with the same secret, so new versions install over old ones. Keep that password private and never change it.
