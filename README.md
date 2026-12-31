<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png">
  <img src="assets/hero-light.png" alt="T3 Code shown with the compact themes">
</picture>

# T3 Code compact themes

Six dense, desktop-style themes for [T3 Code](https://github.com/pingdotgg/t3code), each with a light and a dark version.

## Why

Modern interfaces went too far with padding, and their buttons look like they belong on a landing page. These themes bring back the density of the Windows 7 Control Panel era: utility first, beauty second.

Dense does not mean cramped. There is still some padding, there are still icons, and there is one clear primary button.

## Before and after

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/before-after-dark.png">
  <img src="assets/before-after-light.png" alt="The same T3 Code window before, with the stock theme, and after, with the Basic theme">
</picture>

Same data, same 1280x800 window, with the Working section off on both sides:

| | Stock | Basic |
|---|---|---|
| Whole threads visible | 7 | **16** |
| Whole rows visible in Settings > General | 7 | **12** |
| Top bar | 52 px | **30 px** |
| Height of the same long answer | 546 px | **393 px** |

Full-size pictures: [stock T3 Code](screenshots/stock.png) and [Basic](screenshots/basic-full.png).

## The themes

### <img src="assets/emblem-basic.svg" width="32" height="32" align="center" alt=""> Basic

The base that the other five share: blue links, green headings and no effects.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/basic-dark.png">
  <img src="screenshots/basic-light.png" alt="T3 Code with the Basic theme: plain surfaces, blue links and green headings">
</picture>

[Settings page in Basic](screenshots/basic-settings.png)

### <img src="assets/emblem-visa.svg" width="32" height="32" align="center" alt=""> Visa

After Windows 7: Aero-style glass and glossy buttons. Windows 7 had no dark mode, so the dark version is an interpretation.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/visa-dark.png">
  <img src="screenshots/visa-light.png" alt="T3 Code with the Visa theme: Aero-style glass and glossy buttons">
</picture>

[Settings page in Visa](screenshots/visa-settings.png)

### <img src="assets/emblem-pane.svg" width="32" height="32" align="center" alt=""> Pane

After Windows 10 and 11: flat and square, with Acrylic popups.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/pane-dark.png">
  <img src="screenshots/pane-light.png" alt="T3 Code with the Pane theme: flat surfaces and square corners">
</picture>

[Settings page in Pane](screenshots/pane-settings.png)

### <img src="assets/emblem-fruit.svg" width="32" height="32" align="center" alt=""> Fruit

After macOS: frosted menus and a solid blue selection.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/fruit-dark.png">
  <img src="screenshots/fruit-light.png" alt="T3 Code with the Fruit theme: macOS-style controls and a solid blue selection">
</picture>

[Settings page in Fruit](screenshots/fruit-settings.png)

### <img src="assets/emblem-garden.svg" width="32" height="32" align="center" alt=""> Garden

After GNOME: Adwaita greys, a neutral selection and no blur.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/garden-dark.png">
  <img src="screenshots/garden-light.png" alt="T3 Code with the Garden theme: Adwaita greys and a neutral selection">
</picture>

[Settings page in Garden](screenshots/garden-settings.png)

### <img src="assets/emblem-fusion.svg" width="32" height="32" align="center" alt=""> Fusion

After Qt's Fusion style: bevelled controls and classic scrollbars.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/fusion-dark.png">
  <img src="screenshots/fusion-light.png" alt="T3 Code with the Fusion theme: bevelled controls and classic scrollbars">
</picture>

[Settings page in Fusion](screenshots/fusion-settings.png)

## Install

1. Download a theme file: [Basic](themes/basic.json), [Visa](themes/visa.json), [Pane](themes/pane.json), [Fruit](themes/fruit.json), [Garden](themes/garden.json) or [Fusion](themes/fusion.json). On the file's page, use the "Download raw file" button.
2. In T3 Code, open **Settings > Appearance > Add theme > Choose files**, pick the file, then press **Add theme**.
3. Select the new theme.

**Update:** import the new file, then delete the old card.

**Undo:** select **T3 Code** in the same place, or press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>A</kbd>.

## Sidebar layouts

The sidebar layout is a setting of the app, not part of a theme. These two suit the themes well.

For both, open **Settings > Appearance > Sidebar thread rows > Customize** and set:

- **Top:** Thread title, Time and status
- **Middle:** empty
- **Bottom:** Project name
- **Hidden:** everything else

### Grouped by project

Turn on the boring sidebar in **Settings > Labs**.

<img src="screenshots/sidebar-projects.png" alt="Sidebar with threads grouped under their projects">

### One list

Leave the boring sidebar off, and turn off **Working section** in **Settings > General**.

<img src="screenshots/sidebar-list.png" alt="Sidebar with all threads in one list, each with its project name below the title">

## Compatibility and limits

- Made for T3 Code 0.1.18. Tested in Chromium, but not systematically in the Windows desktop app.
- Some rules depend on the app's internal markup, so an app update may turn parts of a theme off.
- On the desktop, the right-click and thread title menus are native and cannot be themed.
- Blur works only inside the window; the desktop behind it does not show through.
- Long names are shortened at the end, because CSS cannot shorten them in the middle.
- No font files are included. Basic, Visa, Pane and Fusion use your computer's own Segoe UI if it has it. Fruit and Garden fall back to Inter, which the app bundles, when their system fonts are missing.

## Build from source

You need Node.js and nothing else.

```sh
node build.mjs           # write the files in themes/
node build.mjs --check   # check that themes/ is up to date
```

Edit the files in `src/`, never those in `themes/`: the build overwrites them.

## Contributing

Bug reports and pull requests are welcome. For a display bug, please attach a screenshot and give the theme, the app version and your display scaling. For a pull request, edit `src/`, run the build and commit both folders.

## Credits and licence

Released under the [MIT License](LICENSE). Visa adapts parts of 7.css and Fruit adapts parts of Photon. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for links and all notices.

Made with the help of Claude.

This is an unofficial project. It is not affiliated with or endorsed by T3 Code, Microsoft, Apple, the GNOME Foundation, The Qt Company or Visa Inc. System names only describe the inspiration.
