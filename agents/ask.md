# Ask

Look things up here while you work. Each heading is a question.

## Which variable is that color?

Every variable carries its light and dark value, so you never write a dark rule. Newly follows the computer's theme. To fix one, set `data-theme="light"` or `data-theme="dark"` on `<html>`.

### Ink

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--k100` | black | white | Names, labels, the active item |
| `--k80` | black 80% | white 84% | Text on chips |
| `--k70` | black 70% | white 74% | Body text |
| `--k60` | black 60% | white 64% | Text that comes second |
| `--k50` | black 50% | white 56% | Bylines, dates, idle navigation |
| `--k40` | black 40% | white 46% | Idle icons, field placeholders |
| `--k24` | black 24% | white 32% | The chat bar's placeholder, disabled tabs |
| `--k20` | black 20% | white 24% | Panel edges, lines between cards |
| `--k16` | black 16% | white 20% | Menu and composer borders, a border under the pointer |
| `--k10` | black 10% | white 14% | Every other border |
| `--k08` | black 8% | white 12% | Pressed, or hover on something already tinted |
| `--k06` | black 6% | white 10% | Pressed, on a bordered control |
| `--k05` | black 5% | white 9% | Empty progress dots, loading blocks |
| `--k04` | black 4% | white 7.5% | Active row, hover on a quiet button |
| `--k03` | black 3% | white 5.5% | Switch track, hover on a row |
| `--k02` | black 1.8% | white 3% | The lightest hover, for table rows |

### Backgrounds

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--canvas` | white | #121213 | The page |
| `--fill` | white | #1c1c1e | Cards, fields, buttons, the chat bar |
| `--panel` | white 75% | #202022 75% | Panels in the window |
| `--glass` | white 70% | #262629 72% | Menus, pickers |
| `--outer` | white 60% | #262629 50% | The composer's outer edge |
| `--thumb` | white | #37373b | The moving part of a switch |
| `--sunken` | #f2f2f2 | #2a2a2d | A selected icon button, tags, avatars without a photo |
| `--soft` | #ebebeb | #303034 | The chat bar's border |
| `--tree` | #e5e5e5 | #38383c | Lines that join rows in a tree |
| `--stage` | #fafafa | #0d0d0e | A backdrop for showing one component |

### Meaning

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--build` | #3c63ff | #7e98ff | Build mode, running, focus |
| `--build-ink` | #2d51e0 | #9bb0ff | Blue text |
| `--plan` | #bbaa2c | #dccb52 | Plan mode, needs the person |
| `--plan-ink` | #7c6f0c | #dccb52 | Yellow text |
| `--ask` | #2cbb80 | #4fd49d | Ask mode, done |
| `--ask-ink` | #167a50 | #4fd49d | Green text |
| `--danger` | #e71616 | #ff6b6b | Broken, destructive |
| `--danger-ink` | #c91010 | #ff8080 | Red text |
| `--blue` | #3c63ff | #3c63ff | Selection, progress dots, the live dot |

### Tints

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--build-05` | #3c63ff 5% | #7e98ff 10% | A drop zone, a checked table row |
| `--build-10` | #3c63ff 10% | #7e98ff 17% | Behind blue text, the ring around a focused field |
| `--build-40` | #3c63ff 40% | #7e98ff 50% | The focus outline |
| `--plan-10` | #bbaa2c 14% | #dccb52 15% | Behind yellow text |
| `--ask-10` | #2cbb80 12% | #4fd49d 15% | Behind green text |
| `--danger-10` | #e71616 8% | #ff6b6b 15% | Behind red text |

`--g-blue` and `--g-dark` fill the blue and black buttons. They are gradients, so they go in `background-image`.

## What are the corners, shadows and times called?

| Corner | Smoothed | Use |
| --- | --- | --- |
| `--r6` | `--s6` | Extra small icon buttons |
| `--r8` | `--s8` | 28px controls, badges, checkboxes |
| `--r10` | `--s10` | 34px controls, rows, feature cards |
| `--r14` | `--s14` | Menus |
| `--r16` | `--s16` | Tables, lists, toasts, the window |
| `--r20` | `--s20` | The chat bar |
| `--r24` | `--s24` | The composer, modals |

The smoothed ones need `corner-shape: var(--smooth)` on the same element. Without it they look slightly too round.

| Shadow | Use |
| --- | --- |
| `--sh-thumb` | A switch's thumb, blue and black buttons |
| `--sh-card` | A card under the pointer or selected |
| `--sh-bar` | The chat bar |
| `--sh-comp` | The composer, the wide project card |
| `--sh-menu` | Menus, toasts, tooltips |
| `--sh-picker` | The simulator picker |
| `--sh-window` | The window, modals, drawers |
| `--sh-icon` | App icons |

| Time | Curve | Use |
| --- | --- | --- |
| `--swift` | Browser default | Color, hover, press |
| `--quick` | `--ease` | Menus, tooltips, carets |
| `--slide` | `--ease` | Thumbs, the line under a tab |
| `--open` | `--ease` | Drawers, modals, folds |

`--spring` is for checkmarks and app icons. `--ease-io` is for something leaving the way it came.

Fonts are `--font` for everything, `--font-bar` inside the chat bar and `--mono` for code.

## Which icon does Newly use for that?

Newly's icons are Phosphor Regular. Use the one that already has the meaning:

| Icon | Means |
| --- | --- |
| `Play` | Preview or run the app |
| `Rocket` | Deploy |
| `CubeFocus` | Review an idea, the simulator |
| `GitBranch` | Branch an idea |
| `GitMerge` | Merged |
| `Spinner` | View progress, on a button |
| `CircleNotch` | Working right now. It spins |
| `Chat` | Follow up |
| `Hammer` | Build mode, the Create page |
| `LightbulbFilament` | Plan mode |
| `Question` | Ask mode, support |
| `Cloud` | Runs remotely |
| `Laptop` | Runs on this computer |
| `LaptopFill` | Running on this computer now |
| `CubeTransparent` | The model |
| `Wrench` | Skills, or fixing something |
| `Atom` | The agent using the app by itself |
| `PaperPlane` | TestFlight, sharing with testers |
| `AppStoreLogo`, `GooglePlayLogo` | A public release |
| `Flask` | Testing |
| `DeviceMobileCamera` | A phone, an emulator |
| `DotsThree` | More, in a row or a toolbar |
| `DotsThreeVertical` | More, beside buttons |
| `CaretDown` | Opens a menu |
| `CaretRight` | Opens something to the side |
| `ArrowUp` | Send |
| `Stop` | Stop the agent |

`NW.I('Rocket')` draws one at the size its control sets, and `NW.I('Rocket', 24)` at a size you choose. Names ending in `Light` are thinner and only for 24px empty states. A name that isn't in the set draws nothing, so check here if an icon is missing.

Every name in the set:

`AndroidLogo`, `AppStoreLogo`, `AppleLogo`, `ArrowClockwise`, `ArrowDown`, `ArrowLeft`, `ArrowLineUp`, `ArrowRight`, `ArrowSquareOut`, `ArrowUp`, `ArrowsInSimple`, `ArrowsOutSimple`, `Atom`, `Bell`, `Binoculars`, `BoundingBox`, `BoxArrowDown`, `Bug`, `BugLight`, `Camera`, `CardsThree`, `CaretCircleDoubleUp`, `CaretCircleDown`, `CaretCircleUp`, `CaretDoubleLeft`, `CaretDoubleRight`, `CaretDown`, `CaretLeft`, `CaretRight`, `CaretUp`, `CaretUpDown`, `ChartPie`, `Chat`, `ChatTeardropText`, `Chats`, `ChatsTeardrop`, `Check`, `CheckCircle`, `Circle`, `CircleHalf`, `CircleNotch`, `CirclesThreePlus`, `Cloud`, `CloudArrowUp`, `CloudSlash`, `CloudSlashLight`, `Code`, `Columns`, `Compass`, `Copy`, `Cube`, `CubeFocus`, `CubeFocusLight`, `CubeTransparent`, `CursorClick`, `CursorText`, `Database`, `DeviceMobileCamera`, `DeviceMobileSpeaker`, `DeviceRotate`, `DotsThree`, `DotsThreeVertical`, `DownloadSimple`, `Eye`, `EyeSlash`, `File`, `FilmSlate`, `FilmStrip`, `Flask`, `FolderOpen`, `FunnelSimple`, `GearSix`, `GitBranch`, `GitMerge`, `Globe`, `GlobeSimple`, `GooglePlayLogo`, `Hammer`, `HandPointing`, `HardDrives`, `House`, `HouseSimple`, `Image`, `ImagesSquare`, `Info`, `Key`, `Laptop`, `LaptopFill`, `LightbulbFilament`, `Lightning`, `Link`, `List`, `ListChecks`, `Lock`, `MagnifyingGlass`, `MagnifyingGlassLight`, `MapPin`, `Megaphone`, `Microphone`, `Minus`, `Monitor`, `Moon`, `Notebook`, `Palette`, `PaperPlane`, `Paperclip`, `PaperclipHorizontal`, `Pause`, `PencilSimple`, `Play`, `Plugs`, `Plus`, `PlusCircle`, `Power`, `PowerLight`, `Prohibit`, `Pulse`, `PushPin`, `PushPinSlash`, `QrCode`, `Question`, `Rocket`, `Rows`, `SealCheck`, `ShareNetwork`, `SidebarSimple`, `Signpost`, `SlidersHorizontal`, `Slideshow`, `Spinner`, `SquaresFour`, `Stack`, `StackPlus`, `Star`, `Stop`, `Suitcase`, `Sun`, `Table`, `Tag`, `TerminalWindow`, `TextAa`, `TextIndent`, `TextOutdent`, `ToggleRight`, `TrashSimple`, `UploadSimple`, `User`, `Users`, `Warning`, `WarningCircle`, `Waveform`, `Wrench`, `X`

## How should each state look?

If you have to draw a control yourself, give it these. They are what the rest of the kit does.

| State | Look |
| --- | --- |
| Pointer over, bordered | Border to `--k16`, with `--k03` laid over the fill |
| Pointer over, no border | `--k04` behind it |
| Pointer over, blue or black | 10% brighter. A black button gets slightly darker in the dark theme |
| Pressed | `--k06` or `--k08`, and shrink to .975. Icon buttons shrink to .94 |
| Focused by keyboard | A 2px outline in `--build-40`, 2px away |
| Focused field | `--build` border and a 3px ring in `--build-10` |
| Selected row | `--k04` behind it, text to `--k100` |
| Selected card | `--blue` border and `--sh-card` |
| Working | A spinner where the icon was, the same width, no clicks |
| Disabled | 40% opacity and no clicks. Say why close by |
| Wrong | `--danger` border, with the fix written under it in `--danger-ink` |

## What do the keys do?

| Where | Keys |
| --- | --- |
| Switch, tabs | Left and Right, Home, End |
| Menu | Up and Down, Home, End, or the first letter of an item. Right and Left open and close a side menu. Tab closes everything |
| Select | Down or Up opens it, then as a menu |
| Toggle, checkbox | Space, Enter |
| Chat bar | Enter sends, Shift and Enter starts a new line |
| Modal, drawer | Tab stays inside. Escape closes the top layer only |
| Simulator picker | Up and Down turn a wheel |

## It isn't in the kit. What now?

1. Look for it under another name. A dropdown is `NW.openMenu`, a popover is `NW.pop`, an alert is a callout, a progress bar is `NW.Dots`.
2. Try joining two that exist. A split button is `NW.Button` beside `NW.IconButton`, 6 apart. A preference is a settings row with a toggle.
3. If neither works, start from the plain parts: 34 tall, corner 10, a `.5px` border in `--k10`, `--fill` behind it, 12 or 13 text, a 16px icon with 10 between. Then add the states above.
4. Tell the person what you added, and where.

Change `tokens.css` or `ui.css` only if the person asked you to change the kit itself.

## Something looks or acts wrong. Why?

### The thumb of a switch is missing, or sits in the wrong place

It was measured before it was on the page, or while hidden. Call `NW.ready(root)` after inserting it, and again after you show it.

### The chat bar wraps strangely

Call `NW.bars(root)`. Under 400 wide it always uses two rows, which is correct.

### A menu, modal or toast throws an error

The page has no `#layer`, `#over` or `#toasts`. Add all three, once, at the end of `<body>`.

### window.NW is undefined

`NW` is a constant, so it isn't a property of `window`. Write `NW.Button(...)`. If that fails too, the scripts are in the wrong order.

### Pictures don't load

The kit looks for `img/` beside `ui.js` and `ui.css`. Copy the folder with them.

### The text is slightly too wide

The page is missing Inter, or the `body` rule from the starter page that sets the letter spacing.

### A select loses its value after a redraw

The value is on the element, in `data-value`. Save it when `nw` fires and pass it back as `value`.

### The glow looks too strong

There are probably two chat bars in view. Keep one, and use `noGlow: true` for any inside a card.

## What gives away a screen that isn't Newly's?

- Two blue buttons in one panel.
- Gray made from a hex code. Newly's grays are black at a strength, so they pick up what's behind them.
- A full pixel of border, or a shadow on a panel.
- Bold headings, or a panel title above 16.
- Yellow or green used as decoration, away from a mode or a state.
- Magenta on a button.
- A bubble, a name or a picture on the agent's replies.
- A page with nothing to show and no next step.
- A spinner in the middle of an empty panel. Use loading blocks in the shape of what's coming.

## How do I check it?

Look at it in a browser at 1280 x 832, then 1104 x 719, then 520 wide. Switch to the dark theme and look again. Go through it with Tab, Enter and Escape.

Then run this in the console. It lists anything worth a second look:

```js run
(() => {
  const notes = new Set();
  for (const e of document.querySelectorAll('body *')) {
    if (!e.offsetParent) continue;
    const own = getComputedStyle(e);
    for (const name of (e.getAttribute('style') || '').match(/--[\w-]+(?=[,)])/g) || [])
      if (!own.getPropertyValue(name)) notes.add('No such variable: ' + name);
    if (e.matches('button, a, input, textarea') && !(e.ariaLabel || e.textContent.trim() || e.labels?.length))
      notes.add('No name for screen readers: ' + e.outerHTML.slice(0, 80));
    if (e.matches('.btn, .sel, .seg, .inp') && ![28, 34, 36].includes(e.offsetHeight))
      notes.add('Unusual height, ' + e.offsetHeight + ': ' + e.className);
    if (e.matches('.pane:not(.canvas), .modal, .drawer, .perm') && e.querySelectorAll('.btn.primary').length > 1)
      notes.add('More than one blue button: ' + e.className);
  }
  return [...notes];
})()
```

When you're unsure how something moves, compare it with the [live controls](https://nomnomburger.github.io/newly-controls/).
