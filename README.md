<div align="center">

# Shell Shockers — Mod Menu

**One menu for your [Shell Shockers](https://shellshock.io) mods. Add any userscript, switch themes and turn mods on or off without reloading.**

<br>

[![Install Mod Menu](https://img.shields.io/badge/Install_Mod_Menu-one_click-2ea44f?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Mod-Menu/main/Shell-Shockers-Mod-Menu.user.js)

[![Version](https://img.shields.io/badge/version-1.11.1-0E7697?style=flat-square)](./Shell-Shockers-Mod-Menu.user.js)
[![License: MIT](https://img.shields.io/badge/license-MIT-lightgrey?style=flat-square)](./LICENSE)
[![Installs](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fabacus.jasoncameron.dev%2Fget%2Fvirojet-mod-menu%2Finstalls&query=%24.value&label=installs&color=2ea44f&style=flat-square)](#privacy)

</div>

---

## Install

1. **Get Tampermonkey** for your browser: [Chrome](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) · [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) · [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/) · [Opera GX & others](https://www.tampermonkey.net/) (or use [Violentmonkey](https://violentmonkey.github.io/))
2. **[Click here to install Mod Menu](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Mod-Menu/main/Shell-Shockers-Mod-Menu.user.js)**, then press **Install** on the page that opens
3. **Reload [shellshock.io](https://shellshock.io)**

> [!TIP]
> Chrome, Edge, Brave and Opera need **Allow User Scripts** turned on: Extensions → Tampermonkey → Details.

Tampermonkey updates it by itself from this page when a new version is out.

## Open it

- Press **`** (the key under Esc), or
- click the **puzzle piece** button next to the settings gear on the home screen.

To pick a different key, open the menu and click **Hotkey** at the bottom, then press the new key. Esc cancels. Keys the game already uses (like W or R) are refused, so the menu never steals a control.

Installed mods and themes show their icons. If the menu has no local picture for a script, it shows the initials instead. If a mod changed its icon, press **Reset icons** at the bottom: the menu reads each mod's icon from its script's code again.

## Put your mods in order

Drag a mod's card up or down the Mods list to move it (on a touch screen, drag it by the dots on its left). The other cards slide aside, the list scrolls when you hold a card near its top or bottom edge, and Esc puts the card back. With the keyboard, **Alt+Up** and **Alt+Down** move the card whose switch has focus.

The order is saved. A mod you install later goes at the end. Only the list changes: when and how each mod runs stays the same.

## Add a script

1. Open the menu and click **Add script**.
2. Paste a link to the script, or paste all of its code. You can also click **Choose file**, or drop a `.user.js` file on the menu.
3. Click **Add** (or press Ctrl+Enter).

These links work:
- a direct link to a `.user.js` file, such as a raw GitHub link;
- a GitHub file page;
- a Greasy Fork script page.

Some sites don't let the game's page download from them. The menu tells you when that happens; open the link, copy the code, and paste it instead.

The script turns on right away. A script with "theme" in its name goes in the **Theme** section, where only one theme is on at a time.

> [!IMPORTANT]
> If Tampermonkey also runs the script, turn it off in Tampermonkey. Otherwise it runs twice, and the menu can't switch off the Tampermonkey copy.

- **To update** a script you added from a link, press **Updates** at the bottom of the menu. A card gets an **Update** button when the link has a newer version. Nothing is checked until you press it. You can also add the new version by hand: a script with the same name and namespace replaces the old one and keeps its saved settings.
- **To remove** one, click **Remove** on its card, then **Remove it?** to confirm. This deletes its code and everything it saved.

### Edit or copy a script

Click **Edit** on a script you added. Its whole code opens in a wider editor.

- **Copy** copies the whole script, including changes you haven't saved.
- **Save** (or Ctrl+S) saves the code and starts it again if it's on. Its settings, on/off choice, group and original link stay the same, even if you change its name.
- **Cancel** returns to the list. If you changed anything, press **Discard changes?** to confirm; Esc works the same way.

Closing the menu keeps your current draft until you reload the page or edit another script. Open **Edit** on the same script to continue. A code error or failed storage write keeps the previous saved script. Updating a script from its original link replaces your edits.

Scripts installed separately in Tampermonkey are edited in Tampermonkey; their cards have no Edit button here.

### Share your mods

Click **Export** at the bottom of the menu. It saves one file, `shell-shockers-mods-<date>.json`, that you can send to someone else:
- every script you added to the menu, with its whole code (your edits included), the files it needs, the link it came from, and whether it's on;
- a link to each published mod that Tampermonkey runs for you (Better HUD, Gun Sounds, Stats Mod, Valorant Kill Sounds, Valorant Sensitivity, Cherry Blossom, Blossom V4, and the Greasy Fork themes the menu [finds by itself](#mods-it-finds-by-itself)), since the menu can't read their code. Mods with no public link are left out, and the message after Export names them.

Settings aren't in the file: whoever imports it starts with each mod's defaults.

**To import**, open **Add script** and choose the file (or drop it on the menu, or paste its text). The **Import mods** view lists what's in it before anything changes:
- **Add** adds the scripts it lists, on or off as they were in the file. One you already have with the same code is left as it is; one whose code differs replaces your copy and keeps your on/off choice. One you already have from Tampermonkey is skipped.
- **Install** on a Tampermonkey mod opens its link in a new tab, where Tampermonkey offers to install it. Reload the game afterwards.

Only import files from people you trust: the scripts in it run like any script you add.

### What turning a script off does

The menu runs the scripts you add, and keeps track of what each one does. Turning a script off:
- takes away what it added to the page, and puts back what it removed or changed;
- stops its timers, animation frames, listeners and observers;
- puts back the game functions and globals it replaced when it started.

Turning it on again runs it again from the start.

Some changes can't be undone without a reload. When that happens, the card says so and shows a **Reload** button:

| The card says | Why |
|---|---|
| Parts of it start with the page. Reload to start them. | The script hooks into the game while the page loads, so turning it on later only starts part of it. |
| Some of its changes stay until you reload. | Something it changed couldn't be put back live. A script that changed the game's code as it loaded keeps the functions that code calls, so the game doesn't break while it's off. |
| It hit an error inside the game's code. | The script hooks the game and no longer fits this version of the game. If the game misbehaves, turn it off and reload. |
| The game didn't start: this script hit an error… | Its error stopped the game from loading. Press the menu key, turn it off and reload. A notice says the same, since the game's own screen never appears. |

Changes a script makes inside the game's own data, or saves in the game's storage, aren't tracked. Neither is a text, style or attribute change it makes right after a download finishes; that change stays until you reload. What the game's own code sets up or changes stays the game's, even when a script's code called it, so turning a script off never stops the game's own loop.

### Where added scripts are kept

They're saved in your browser's storage for the game site, not in Tampermonkey. So:
- each game address (shellshock.io, algebra.best and so on) has its own list;
- clearing the site's data removes them;
- there is no fixed limit on the number of scripts. Code and downloaded files that exceed the menu's share of localStorage go into IndexedDB, which has a larger, browser-managed allowance. Available storage and disk space still apply;
- a file several scripts `@require` (the same library from the same template, for example) is kept once and shared. It's deleted when the last script that uses it is removed.

Scripts set to start with the page get priority in localStorage so they can run immediately. A script kept in IndexedDB waits for its code to be read back; a script that must change the game as it loads may start too late. Its card says when that happens. Keep scripts that need guaranteed early startup in Tampermonkey.

### What scripts get

Scripts get the usual Tampermonkey functions:
- the value functions (`GM_getValue`, `GM_setValue` and the rest);
- `GM_addStyle` and `GM_addElement`;
- `GM_registerMenuCommand`, shown as buttons on the script's card;
- `GM_xmlhttpRequest`, `GM_notification`, `GM_setClipboard` and `GM_openInTab`;
- `GM_getResourceText` and `GM_getResourceURL`;
- `GM_info` and `unsafeWindow`;
- the `GM.*` versions of all of these.

`@require` and `@resource` files are downloaded when you add the script. Each script runs at its `@run-at` time, and only on pages its `@match`, `@include` and `@exclude` allow.

`GM_xmlhttpRequest` goes through the game's page, so it only reaches sites that allow it. Keep scripts that need other sites in Tampermonkey.

## Mods it finds by itself

Mods Tampermonkey runs show up here too:

| Mod | What the menu does |
|---|---|
| **Cherry Blossom** theme | Switches it on or off live, petals included. |
| **Blossom V4** theme | Switches it on or off live. |
| **Fuji Dusk** theme | Switches it on or off live. Its own settings open from the **Settings** button on its card. |
| **Fuji Dark** theme | Switches it on or off live. It adds itself to the menu (private theme, not published). |
| **Gojo** theme | Switches it on or off live. It adds itself to the menu (private theme, not published). |
| **[Better HUD](https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod)** | Listed as always on. **Settings** jumps to Better HUD's MODS tab, where its own switches are. |
| Themes from Greasy Fork: **[NSC Clan](https://greasyfork.org/scripts/599871)**, **[CatRolution's](https://greasyfork.org/scripts/599478)**, **[ThatOneGuySS'](https://greasyfork.org/scripts/462581)**, **[Gaming](https://greasyfork.org/scripts/457225)** and **[Ice](https://greasyfork.org/scripts/563787)** | Switches it on or off live, so it takes turns with your other themes. Off, its stylesheet is turned off and what it adds (NSC's falling text, Ice's snow) is hidden; its own timers keep running until you reload. |
| Any mod that registers itself | Turned on or off live. See [For mod authors](#for-mod-authors). |

**Themes:** pick one, or pick **Game default** for the normal look. The screen fades over to the new look, and the menu itself follows the theme you pick.

**Your choices are saved.** When you load the game again, a theme you turned off stays off from the first frame, with no flash. When you install a new theme, it takes over once; switch back any time.

**A theme in Tampermonkey and in the menu** gets one card, the one you added. Tampermonkey's copy starts with the page whatever the menu says, so picking the card switches that copy, and the card says so. To use the copy you added instead, turn the theme off in Tampermonkey.

> [!NOTE]
> **Why Better HUD has no switch when Tampermonkey runs it:** it changes the game while the page loads, so turning it off needs a reload. Use its MODS tab to turn its parts on or off. To get a switch, turn it off in Tampermonkey and add it to the menu instead. Turning it off then still leaves some of its changes until you reload.

## More mods by Virojet

| Mod | What it does |
|---|---|
| **[Smoke Logo](https://github.com/Virojet/Shell-Shockers-Smoke-Logo)** | Add your own logo to grenade and rocket smoke. Use one smoke-logo mod at a time: it pauses while Shellstrike is on. |
| **[Shellstrike Mod](https://github.com/Virojet/Shell-Shockers-Shellstrike-Mod)** | Shellstrike-themed smoke and effects. Use one smoke-logo mod at a time: while it's on, Smoke Logo pauses. |
| **[Crosshair Mod](https://github.com/Virojet/Shell-Shockers-Crosshair-Mod)** | Better HUD's crosshair editor on its own. It steps aside when Better HUD runs. |

## For mod authors

Add your mod to the menu with a few lines. This works whether your script or the menu loads first:

```js
(window.ssModMenuQueue = window.ssModMenuQueue || []).push({
  id: "my-mod",                 // letters, numbers, . _ - (up to 48)
  name: "My Mod",
  description: "What it does, in one line.",
  group: "mod",                 // or "theme": only one theme is on at a time
  enable() { /* turn it on  */ },
  disable() { /* turn it off */ },
});
```

`enable()` and `disable()` must work again and again without a reload. If the player saved your mod as off, the menu calls `disable()` right away, before the first paint.

If a player adds your script to the menu, this doesn't make a second card. Your `disable()` runs when they switch the script off, before the menu undoes the rest, and your `openSettings()` gets the **Settings** button on the script's card.

Optional fields:

| Field | Meaning |
|---|---|
| `version` | Shown next to the name. |
| `icon` | A base64 image data URL up to 128 KiB. Added scripts can supply `@icon64` or `@icon` in the header. Hosted URLs are skipped. |
| `defaultOn: false` | Starts off the first time it's seen. |
| `active: false` | Your mod isn't applied yet, so the menu calls `enable()` if it should be on. |
| `openSettings()` | Adds a **Settings** button to the card. Return `false` if your settings can't open right now. |
| `alwaysOn: true` | Listed with no switch, for mods that can't be turned off live. |
| `url` | Your script's `https://….user.js` link. **Export** puts it in the file, so whoever imports it can install your mod. |

If `enable()` or `disable()` throws, the card shows the error and the switch stays where it really is.

### `window.ssModMenu`

| Call | Does |
|---|---|
| `register(def)` | Same as pushing to the queue. Returns `{ id, isEnabled(), setEnabled(on), unregister() }`. |
| `unregister(id)` | Removes a mod from the list. |
| `isEnabled(id)` / `setEnabled(id, on)` | Reads or changes a mod. |
| `getTheme()` / `setTheme(id)` | The current theme id, or `"none"` for Game default. |
| `addScript(source)` | Adds a script from a link or its code, and turns it on. Returns a promise of its id. |
| `editScript(id, code)` | Saves changed code for an added script, keeping its id, settings, on/off choice, group and source link. Returns a promise of its id. |
| `removeScript(id)` | Removes an added script and everything it saved. |
| `list()` | Every mod with its id, name, group, version and state. Added scripts have `script: true`. |
| `open()` / `close()` / `toggle()` | Shows or hides the menu. |

After each change the menu fires `ssmodmenu:change` on `window`, with `{ id, enabled }` in `event.detail`.

## Privacy

- Icons come from the menu or your installed scripts. No remote images are requested when you open the menu. **Reset icons**, only when you press it, downloads each mod Tampermonkey runs from the link it installs from (GitHub) to read the embedded `@icon64` or `@icon` in its header; a hosted icon is never requested.

- **Install count:** the first time it runs, one anonymous hit goes to a public counter ([Abacus](https://abacus.jasoncameron.dev)) so the installs badge above stays current. No settings, scripts, names or IDs. It's sent once per browser; the `ssmm-install-counted` key in site storage remembers it.
- **Scripts you add** are downloaded from the link you give, and **Updates** looks at that same link, only when you press it. They are kept in your browser.
- **Export** saves its file on your computer and sends nothing anywhere. Importing a file downloads nothing either, except a `@require` or `@resource` file it doesn't include; **Install** only opens the link it shows.

## Changelog

### 1.11.1 — 2026-12-13
- **Roomier, one-row footer:** the buttons share one row with more space around them, and never wrap (on a phone the row scrolls sideways). The version moved next to the title, and messages show under the title. **Check for updates** is now called **Updates**.

### 1.11.0 — 2026-12-13
- **Reset icons** at the bottom of the menu reads each mod's icon from its script's code again, so a mod that changed its icon shows the new one. Added scripts use their saved code; mods Tampermonkey runs are downloaded from their install link, only when you press it. A mod whose code has no embedded icon goes back to the menu's artwork or its initials.

### 1.10.2 — 2026-12-13
- **New icon:** an orange puzzle piece on sky blue, without text. Nothing else changed.

### 1.10.1 — 2026-12-13
- Removed the icons next to Mod Menu and Game default. Installed mods and themes keep their icons.

### 1.10.0 — 2026-12-13
- Mod and theme cards now show their icons. The menu includes artwork for ten mods and themes, reads embedded icons from added scripts and uses initials for missing pictures. Opening the menu makes no icon requests.

### 1.9.3 — 2026-12-13
- **Icon:** a Mod Menu icon (an orange puzzle piece between MOD and MENU), shown on Greasy Fork and in your script manager. Nothing else changed.

### 1.9.2 — 2026-12-03
- **Lighter while your scripts run:** keeping track of what each script does now costs less than a third of what it did. With one busy script on the home screen, Mod Menu's own work fell from about 3 ms to under 1 ms per second, and the game's own animation frames and timers no longer pay for it.
- **The game's code stays the game's:** what the game's own code sets up or changes stays the game's, even when a script's code called it, so turning a script off never stops the game's own loop.
- **The menu button waits while you aim:** it no longer comes back while the game has the mouse, and returns as soon as you leave aiming.
- **Reliable script downloads & faster update checks:** added per-request timeouts and automatic jsDelivr mirror fallback for GitHub script and `@resource` downloads, bounded-concurrency update checks so one stalled host never blocks the rest, and safe own-property lookups in `GM_getValues`.

### 1.9.1 — 2026-12-01
- **Menu sounds come back:** when the browser pauses the game's audio, Mod Menu's sounds start again instead of staying silent, and a sound that was held up no longer plays late.
- **Siq's Theme look:** with Siq's Theme installed, Mod Menu takes its purple glass and lilac text.

### 1.9.0 — 2026-11-27
- **Put your mods in order:** drag a mod's card up or down the list (or move it with Alt+Up and Alt+Down). The order is saved, and new mods go at the end.
- **All 77 Shell Shockers mirror domains** are now covered in `@match`.

### 1.8.1 — 2026-11-13
- **Export includes Smoke Logo, Shellstrike and Crosshair Mod:** the file now carries their install links, like the other Virojet mods. Before, an exported file left them out.

### 1.8.0 — 2026-11-12
- **Popular Greasy Fork themes show up and switch live:** NSC Clan, CatRolution's, ThatOneGuySS', Gaming and Ice, when Tampermonkey runs them. They take turns with your other themes, and Export links to them.
- **Themes that rebuild the page's `<head>` no longer break other mods.** Themes made from the community template add their stylesheet with `document.head.innerHTML +=`, which replaced every stylesheet already there, Better HUD's included, with a copy that mod no longer controlled. The menu now adds only the new part, whether it or Tampermonkey runs the theme.
- **Scripts sharing a library share one copy.** A file several scripts `@require` is kept once. Scripts built on the same template (each bringing about 370 KB of libraries) used to fill the menu's room after five or six, so the next ones started from IndexedDB, too late to change the game as it loaded. Scripts added with 1.7.1 keep their own copy until you save or update them.
- **Turning off a script that changed the game's code** keeps the functions that code calls, so the game no longer throws errors while it's off. The card asks for a reload, as before.
- **A script that breaks the game says so.** One that hits an error inside the game's code gets a warning on its card, and if the game then doesn't start, a notice names it and tells you to press the menu key and turn it off.
- A script with "wallpaper" in its name goes in the Theme section too.

### 1.7.1 — 2026-11-01
- **Fixed: picking a theme didn't change the look** when the same theme was both in Tampermonkey and added to the menu. The menu marked the added copy as on, but that copy found the theme already on the page and did nothing, so you saw the game's default look. The two now share one card, and picking it shows the theme.

### 1.7.0 — 2026-10-29
- **Export and import your mods:** Export saves one file with every script you added (code, files, link, on/off) and install links for your Tampermonkey mods. Someone else chooses it under Add script, sees what's in it, and adds it in one click. Settings aren't included.
- When the footer's buttons don't fit beside the version, they get a row of their own under it.

### 1.6.0 — 2026-10-29
- **Edit and Copy:** each script you add has an Edit button, with its whole code, Copy, Save and confirmed discard. Save preserves its settings and on/off choice; Ctrl+S saves, and closing the menu keeps the current draft for this visit.
- **More room for scripts:** overflow code and downloaded files use IndexedDB, removing the old shared localStorage bottleneck. Scripts that start with the page get priority in localStorage; overflow scripts that hook into loading show a timing note when they start late.
- **Safer saves:** a storage failure preserves the previous script and its downloaded files. Overlapping saves finish in order, and removing a script cancels an unfinished save for it.

### 1.5.0 — 2026-10-26
- **A look for the Gojo theme:** black glass over its wallpaper, in the theme's own black, white and gray, with white for what's on. A switch that is on has a dark knob, so it still shows against the white.

### 1.4.1 — 2026-10-25
- **Install count:** an anonymous count of how many browsers run the Mod Menu, so the installs badge above can show it. See [Privacy](#privacy). Nothing else changed.

### 1.4.0 — 2026-10-23
- **Check for updates:** a footer button that looks at the link each script was added from and puts an **Update** button on the cards that have a newer version, so a mod added inside the menu, Better HUD included, no longer stays on the version you added. It runs only when you press it, and an update keeps the script's saved settings.

### 1.3.2 — 2026-10-21
- **The menu makes the game's close sound every time it closes,** the one the Settings window makes. With "reduce motion" turned on in your system or browser the menu closed without it; it now sounds the same with or without the fade.

### 1.3.1 — 2026-10-19
- **Fuji Dark look is blue and gray** now, matching Fuji Dark 1.2.0, which swapped its amber and browns for the blues and grays of the photo's sky.

### 1.3.0 — 2026-10-19
- **A look for every theme:** Blossom V4, Cherry Blossom and the new Fuji Dark theme each get a menu look of their own, and the menu stays readable with any theme. Under Blossom V4 its buttons used to be white on white.
- **Smoother:** switches slide, the menu fades in and out, and picking a theme fades the whole screen over to it.
- **Sounds on everything:** every button and switch plays the game's own UI sound for what it does. Buttons click, switches and themes change, **Add script** and **Cancel** switch like the game's tabs, an added script confirms, and removing a script or picking a key that can't be used sounds like the game's resets. Keyboard presses and Esc sound the same as the buttons they stand for.
- **More fits:** themes sit side by side, and the list fades at the edge when there's more to scroll.
- **Adding scripts:** the menu shows where a dragged file will go, and **Add** shows a spinner while a script downloads.
- **Esc** always works while the menu is open, even with another mod's window underneath it.
- The puzzle button comes back at once when the game rebuilds its top bar.
- Lighter: no blur behind the menu (the game redraws behind it every frame), and keeping track of added scripts costs about 10% less.
- Fixed: selecting text in the Add box and letting go outside the menu closed it.
- Fixed: it could log a sound error when opened before the game's sounds had loaded.

### 1.2.0 — 2026-10-19
- **Blossom V4 theme** is found and switched on or off live, like Cherry Blossom and Fuji Dusk.

### 1.1.0
- Add any userscript by link, code or file; the menu runs it and undoes it when it's switched off.

### 1.0.0
- The first version: a list of your mods and themes with switches that work without a reload.

## License

[MIT](./LICENSE)
