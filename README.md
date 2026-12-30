# Graphite Vue

A dark theme family for GNOME Shell, GTK, Codex CLI, Codex / ChatGPT Desktop, VS Code and Zed.
Vue green marks the cursor, focus and primary actions. Muted blue, amber and coral distinguish types, warnings and deletions.

The name refers to the `#42B883` accent in the [official Vue.js logo](https://github.com/vuejs/art/blob/master/logo.svg). Graphite Vue is an independent theme collection with no affiliation with or endorsement by the Vue.js team. No Vue.js code or artwork is bundled. See the [Vue.js artwork terms](https://github.com/vuejs/art/blob/master/README.md).

![GTK 4 preview with a selected path, progress bar and primary action](gtk/preview.png)

| Canvas | Panel | Text | Secondary text | Accent | Selection |
| --- | --- | --- | --- | --- | --- |
| `#16181D` | `#23272F` | `#E6E9EE` | `#B8C0CC` | `#42B883` | `#076344` |

## Install on Linux

Run the commands you need from the repository root. The links follow updates to this checkout. Keep the checkout in place while using them. Each command leaves existing destinations alone.

### GTK 3, GTK 4 and GNOME Shell

```sh
mkdir -p ~/.local/share/themes
ln -sT "$PWD/gtk/Graphite-Vue" ~/.local/share/themes/Graphite-Vue
```

Select **Graphite-Vue** in your GTK theme picker. To preview GTK 4 in a single process, run `GTK_THEME=Graphite-Vue gtk4-builder-tool preview --id=preview gtk/preview.ui`.

The styles extend GTK's bundled dark resources. Applications with custom styles, including libadwaita apps, may override them. Existing user CSS in `~/.config/gtk-4.0/gtk.css` can also take precedence.

#### GNOME Shell 51

The link above also installs the [Shell stylesheet](gtk/Graphite-Vue/gnome-shell/gnome-shell.css). Enable **User Themes** in Extensions, then select **Graphite-Vue** under **Appearance → Shell** in GNOME Tweaks. GTK and Shell selections are independent.

The stylesheet covers the top bar, Quick Settings, calendar, notifications, overview, search, dash, switcher and on-screen displays. Extensions that style these surfaces can change the result. Select the previous Shell theme or Default to revert.

### Codex CLI

```sh
mkdir -p "${CODEX_HOME:-$HOME/.codex}/themes"
ln -sT "$PWD/codex/graphite-vue.tmTheme" "${CODEX_HOME:-$HOME/.codex}/themes/graphite-vue.tmTheme"
```

Start a new Codex session and choose **graphite-vue** in `/theme`. This TextMate theme controls syntax highlighting. The terminal emulator controls the surrounding terminal colors.

### Codex / ChatGPT Desktop

Copy the entire line from [the desktop preset](desktop/graphite-vue.txt), including the `codex-theme-v1:` prefix. In a client with **Import theme**, open **Settings → Appearance**, choose the dark variant and paste the line in the import dialog.

Importing applies the preset to the dark slot. The stock desktop app does not add a named menu item on import. Export your current preset first if you want to restore it later. The desktop client uses its built-in **Everforest** for code blocks. The custom palette controls the window, text, accent and diff colors.

The [optional Linux customization](desktop/linux/) adds a named picker entry and styles outgoing messages in a local copy of the app.

### VS Code and Code - OSS

In the Extensions view, run **Developer: Install Extension from Location...** from the command palette and choose the [vscode](vscode) folder. Alternatively, link it into your editor's extensions directory.

```sh
# VS Code
mkdir -p ~/.vscode/extensions
ln -sT "$PWD/vscode" ~/.vscode/extensions/efesener-cs.graphite-vue-1.0.0

# Code - OSS
mkdir -p ~/.vscode-oss/extensions
ln -sT "$PWD/vscode" ~/.vscode-oss/extensions/efesener-cs.graphite-vue-1.0.0
```

Restart the editor and choose **Graphite Vue** under **Preferences: Color Theme**. The extension contains only a manifest and color definitions.

### Zed

```sh
mkdir -p ~/.config/zed/themes
ln -sT "$PWD/zed/graphite-vue.json" ~/.config/zed/themes/graphite-vue.json
```

Open **theme selector: toggle** and choose **Graphite Vue**. Restart Zed if the theme list has not refreshed.
