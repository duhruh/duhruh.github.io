When I started looking seriously at password managers, my main goal was pretty straightforward: I wanted good security without giving up control.

Most popular options like LastPass and similar services ask you to store your vault on their servers. Even when everything is encrypted on the client side, you are still trusting their infrastructure, their security posture, and their service sticking around. I never really liked that tradeoff.

<figure class="media-graphic">
  <img src="./assets/posts/void/evolution-timeline.svg" alt="Timeline showing the evolution from cloud vaults to pass and GPG, gopass and codecentric/gopass-ui, Void v1, and Void v3">
  <figcaption>How wanting to keep my passwords in files I control turned into Void.</figcaption>
</figure>

### Starting with `pass` and GPG

Eventually I found [`pass`](https://www.passwordstore.org/) and GPG, and that made a lot of sense to me. I already understood the basic concepts and knew the protocols well enough (my [PGP key](#pgp) has been on this site since 2015), so keeping a folder of encrypted files synced with Git felt right. Nothing was locked behind a proprietary format or a vendor's server, and I could always inspect or decrypt things with standard tools.

### Moving to `gopass` (and Wanting Both)

After using `pass` for a while, I moved over to [`gopass`](https://github.com/gopasspw/gopass). It was a nice upgrade with better ergonomics, multiple mounted stores, YAML metadata support, and built-in OTP handling while keeping the same local-first model.

The CLI is great when I'm working and already have a terminal open. I didn't want to give that up. I just realized we can have both. When I'm relaxing and gaming on my PC, doing some shopping, or out on my phone, I don't want to open a shell just to look up a login. I wanted a nice, pretty, intuitive UI for storing and pulling up my passwords on top of the same repo.

### From `codecentric/gopass-ui` to Void v1

I poked around GitHub for a while and found [`codecentric/gopass-ui`](https://github.com/codecentric/gopass-ui), which I ended up using for a bit. It worked, and it was nice to have a GUI option, but to be honest the UI didn't look that great and it didn't have all the features I wanted.

Around the same time, I also needed something for on the go, so I set up [OpenKeychain](https://www.openkeychain.org/) with [Password Store](https://github.com/android-password-store/Android-Password-Store) on Android. Getting it going was a bit of a pain since I had to import my GPG key and wire up the Git integration manually, but once it was configured it worked okay and I used it for a while too.

On desktop, I eventually decided to build my own. The local project folder on my computer is actually still named `gopass-ui` from when I first spun it up.

I wrote the initial version myself just to get a basic desktop wrapper around `gopass` running. Once that worked, I used AI to help turn it into a polished v1 in late May 2026:

- An Electron, React, and TypeScript app with a three-pane layout
- A global Quick Access search overlay (`Ctrl+Shift+P`)
- A small password generator popup (`Ctrl+Shift+G`)
- Auto Git sync on write and screen-capture protection
- An early version of **Void Drop** for sharing notes or files straight from memory

That became my daily driver pretty quickly. I pushed a few macOS and updater fixes in August (`v1.1.6`), and then mostly just used it for the next few months.

<div class="media-grid">
  <figure>
    <img src="./assets/posts/void/v1-dashboard.png" alt="Void v1.0.0 dashboard from May 2026">
    <figcaption>Void v1.0 (May 2026): the initial desktop wrapper around gopass.</figcaption>
  </figure>
  <figure>
    <img src="./assets/posts/void/v3-dashboard.png" alt="Void v3.3.10 dashboard from December 2026">
    <figcaption>Void v3.3.10 (December 2026): current dashboard with multi-vault support, TOTP, and the updated dark UI.</figcaption>
  </figure>
</div>

### Pushing It Further

In late December I had some free time off work and a fairly long list of things I wished Void could do. Instead of chipping away at them slowly, I decided to go all in with AI and throw it at the repo to see how far I could take it.

Between December 21 and December 26, Void went from `v1.2.0` to `v3.3.10` across 150 commits and 32 releases.

<figure class="media-graphic">
  <img src="./assets/posts/void/release-timeline.svg" alt="Bar chart of Void releases across May, August, and December 21 to 26, 2026">
  <figcaption>Tagged releases in 2026, from the initial May and August builds through the late December push.</figcaption>
</figure>

### What Void Does Today

#### Post-quantum `age` vaults and hidden filenames

One thing that always bothered me about `pass` and `gopass` is that filenames leak metadata. Even though the file contents are encrypted, a path like `personal/banking/chase.gpg` and the Git commit history still show what accounts you have.

Void Native PQ vaults fix that with hybrid post-quantum [`age`](https://age-encryption.org/) encryption (`ML-KEM-768 + X25519`). Entries and attachments are stored under opaque UUID names (`entries/<uuid>.age`, `blobs/<uuid>.age`) with an encrypted `index.age`. Sync defaults to Jujutsu (`jj`) with Git fallback, and everything stays recoverable with standard `age` or `rage` CLI tools. Existing `gopass` and OpenPGP stores still work right alongside it, with a guided migration flow if you ever want to switch.

#### Native prompts with `pinentry-void` and Gatekeeper

Default OS GPG pinentry dialogs tend to look pretty clunky and feel out of place next to everything else. Void ships a zero-dependency Go Assuan shim called `pinentry-void` and a unified Gatekeeper UI that replaces them.

Rather than listening on a localhost TCP port or writing token files to disk, it communicates over OS-native authenticated IPC (Windows Named Pipes with user-SID DACLs and `0700` Unix Domain Sockets with peer PID checks) under screen-capture protection. It handles GPG passphrases, YubiKey touch prompts, and access approvals in one spot.

<div class="media-grid">
  <figure class="media-compact">
    <img src="./assets/posts/void/pinentry.png" alt="Void Pinentry dialog prompting to unlock an OpenPGP key">
    <figcaption>pinentry-void replacing the standard OS GPG passphrase prompt.</figcaption>
  </figure>
  <figure class="media-compact">
    <img src="./assets/posts/void/gatekeeper-consent.png" alt="Void Gatekeeper agent consent card showing verified process, target secret handle, and allowed destination host">
    <figcaption>Gatekeeper approval card showing the requesting process, secret handle, and allowed host.</figcaption>
  </figure>
</div>

#### Everyday desktop UX: Quick Access, TOTP, and Void Drop

Quick Access (`Ctrl+Shift+P`) handles fuzzy search, quick `/new domain user` entry creation, and one-keystroke 2FA copying. Native TOTP codes sit right inside the inspector with a countdown ring and Google Authenticator QR import and export.

For sharing things temporarily, **Void Drop v2** streams notes or files straight from RAM to a recipient's browser over end-to-end encrypted WebRTC (`AES-256-GCM`, optional post-quantum `age`, and Ed25519 signing). Nothing gets saved to a server.

<div class="media-grid">
  <figure>
    <img src="./assets/posts/void/quick-access.png" alt="Void Quick Access fuzzy search overlay showing a Netflix entry with 2FA copy action">
    <figcaption>Quick Access overlay for grabbing a password or 2FA code without opening the full window.</figcaption>
  </figure>
  <figure>
    <img src="./assets/posts/void/totp-dashboard.png" alt="Void dashboard showing a live rotating TOTP code with countdown ring">
    <figcaption>Built-in TOTP display inside the inspector with copy and QR sync actions.</figcaption>
  </figure>
</div>

<figure>
  <img src="./assets/posts/void/void-drop.png" alt="Void Drop v2 P2P ephemeral sharing interface showing active RAM-hosted drops">
  <figcaption>Void Drop v2 hosting temporary encrypted drops directly from RAM over WebRTC.</figcaption>
</figure>

#### Agent Credential Broker and Privacy Firewall

If you run coding agents locally, leaving plaintext `.env` files scattered around your repos isn't ideal. Void includes an Agent Credential Broker (`void-mcp` and `void-run`) that hands tools opaque `void://` handles instead of raw secrets. Requests check a default-deny host allowlist, prompt through Gatekeeper when needed, inject credentials inside a scoped HTTPS proxy, and scrub secret bytes from responses.

There is also an Outbound Privacy Firewall that flags accidental secret pastes into the wrong app or browser origin via an optional origin-only browser extension with no DOM permissions, plus a local pre-flight check before sending something through Void Drop.

#### A shared Rust core and Void for Android

OpenKeychain and Password Store got the job done on my phone, though setting them up was never as smooth as I wanted. I wanted a mobile client that felt native alongside the desktop app and made onboarding a lot easier. I moved the crypto, vault backends, TOTP, and password generation into a shared Rust crate (`void-core`) with UniFFI bindings and built a native Android app in Kotlin and Jetpack Compose.

It opens the same post-quantum `age` and `gopass` vaults, includes guided onboarding (with one-tap GitHub Deploy Key setup over OAuth device flow), plugs into Android inline Autofill and Quick Settings tiles, seals credentials with `BIOMETRIC_STRONG` and `StrongBox`, and talks directly to a YubiKey over NFC (PIV, FIDO2, and OpenPGP).

<div class="media-grid media-grid-phones">
  <figure>
    <img src="./assets/posts/void/android-vault-home.png" alt="Void for Android vault home screen listing post-quantum age and OpenPGP entries">
    <figcaption>Void for Android reading both void-native post-quantum and OpenPGP entries.</figcaption>
  </figure>
  <figure>
    <img src="./assets/posts/void/android-nfc-gatekeeper.png" alt="Void for Android YubiKey NFC Gatekeeper prompt with biometric PIN unlock">
    <figcaption>YubiKey NFC unlock prompt with biometric-sealed PIN support.</figcaption>
  </figure>
</div>

<figure class="media-graphic">
  <img src="./assets/posts/void/architecture-horizon.svg" alt="Three-layer architecture diagram of Void v3 showing desktop, broker, Void Drop, and Android at the top, Gatekeeper and hardware keys in the middle, and local encrypted repositories at the bottom">
  <figcaption>How the desktop app, Android app, Gatekeeper, and local encrypted repos fit together in v3.3.10.</figcaption>
</figure>

### Wrapping Up

Building Void this way got it much further than I would have managed in the same amount of time on my own. I still had to review changes, test on real hardware, and fix plenty of platform bugs along the way (macOS socket path limits, Windows Named Pipe `EPIPE` errors, YubiKey NFC disconnects on Android, and CameraX QR permission quirks). Knowing how the underlying protocols work made it a lot easier to spot when something wasn't right.

At the end of the day, the original goal hasn't really changed. I wanted good security without handing my passwords to a third-party service. Now I can keep using the CLI when I'm working in a terminal, and switch to a clean desktop or Android app when I'm gaming, shopping, or away from my desk.

If you want to check it out:

- **Website and downloads:** [duhruh.me/void](https://duhruh.me/void)
- **Void for Android:** [duhruh.me/void/android.html](https://duhruh.me/void/android.html)
- **Source code (MIT):** [github.com/duhruh/void](https://github.com/duhruh/void)
