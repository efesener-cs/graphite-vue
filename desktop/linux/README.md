# Optional Linux desktop customization

This directory records the local changes for ChatGPT Desktop 26.1218.102019 on Linux. The [portable preset](../graphite-vue.txt) works independently of these changes.

- The dark appearance picker gains a **Graphite Vue** entry that imports the preset. Code blocks use Everforest. The selected label follows the accent, surface, ink and code theme.
- The outgoing message style uses Vue green with graphite text. This CSS stays active across themes in the customized copy. Messages from other users and Dot keep their own styles.
- The launcher selects the system app after an update changes the recorded executable or archives.

## Reproduce the local setup

Use a private copy of your installation. Keep the original app and your existing desktop entry available for rollback. This is an unofficial customization specific to the version above.

1. Copy `/usr/lib/chatgpt` to `~/.local/share/graphite-vue/chatgpt`. Extract its `resources/webview.asar` into a separate working directory with an ASAR tool.
2. From the repository root, run `node desktop/linux/style-webview.mjs /path/to/extracted/webview/assets/async`. The script checks both original asset hashes before writing. It edits the picker and appends [the bubble styles](user-message.css).
3. Repack the extracted tree, keeping `webview/` at the archive root. Replace only the copy's `resources/webview.asar`.
4. Install the launcher and record the matching system version immediately after copying.

```sh
base="$HOME/.local/share/graphite-vue"
install -m 700 desktop/linux/launch-chatgpt "$base/launch-chatgpt"
stat -c '%s:%Y:%i' /usr/lib/chatgpt/ChatGPT /usr/lib/chatgpt/resources/app.asar /usr/lib/chatgpt/resources/webview.asar > "$base/system-version"
```

Set the user desktop entry's `Exec` line to the absolute path of `launch-chatgpt` followed by ` %U`. Fully quit the app before reopening it from the menu. Restore the previous desktop entry to switch back. Keep the version record paired with the copy it was created for.

The repository contains only customization sources. Keep application archives, account data and backups outside the checkout.
