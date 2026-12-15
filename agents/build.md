# Build

How to make Newly screens with this kit. It is plain CSS and JavaScript: functions that take options and return HTML. There is no package to install and nothing to compile. Every example below runs as written.

## Start a page

Copy the kit's files into your project, or link to the hosted ones while you try things out. This page is complete:

```html page
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Travel App</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300..600&display=swap">
<link rel="stylesheet" href="https://nomnomburger.github.io/newly-controls/tokens.css">
<link rel="stylesheet" href="https://nomnomburger.github.io/newly-controls/ui.css">
<style>
body{margin:0;background:var(--canvas);color:var(--k100);font:14px/1.45 var(--font);letter-spacing:-.02em;font-optical-sizing:none;-webkit-font-smoothing:antialiased}
</style>
</head>
<body>
<main id="app"></main>

<!-- Drawers and modals, menus and tooltips, toasts. Once per page. -->
<div id="over"></div><div id="layer"></div><div id="toasts"></div>

<script src="https://nomnomburger.github.io/newly-controls/icons.js"></script>
<script src="https://nomnomburger.github.io/newly-controls/ui.js"></script>
<script src="https://nomnomburger.github.io/newly-controls/product.js"></script>
<script>
const app = document.getElementById('app');
app.innerHTML = NW.Button({label: 'Preview', icon: 'Play', variant: 'primary'}) + NW.ChatBar({mode: 'plan'});
NW.ready(app);
NW.bars(app);
</script>
</body>
</html>
```

The scripts load in that order: `icons.js`, `ui.js`, `product.js`. The second holds the general controls, the third holds the chat bar, simulator, deploy and feature pieces.

| File | Copy it when |
| --- | --- |
| `tokens.css` | Always |
| `ui.css` | Always |
| `icons.js` | Always |
| `ui.js` | Always |
| `product.js` | You need the chat bar, conversation, simulator, deploy or feature cards |
| `img/` | You use the simulator or the sample pictures |

`page.css`, `page.js` and `sections.js` belong to the showcase. Leave them behind.

### After you add markup

The functions only return text. Once it is on the page, three calls measure it:

- `NW.ready(root)` places the thumb of every switch and the line under every tab.
- `NW.bars(root)` fits every chat bar to its width and message.
- `NW.wheels(root)` makes the simulator picker's wheels scroll.

Run the ones you need each time you put new markup in. Clicking, typing and arrow keys need no setup, because the kit listens on the whole document.

### Options they share

`NW.Button`, `NW.IconButton`, `NW.Chip`, `NW.Trigger`, `NW.Toggle`, `NW.Check`, `NW.Select` and `NW.Input` all take these:

- `attrs` adds attributes to the element: `attrs: {'data-save': true, 'aria-label': 'App name'}`.
- `disabled` turns it off.
- `state: 'hover'`, `'active'` or `'focus'` freezes a look for documentation, except on `NW.Select`. Don't use it in a product.
- Labels are escaped for you. If you write your own markup around them, pass text from people through `NW.esc()`.

## Buttons

```js live
NW.Button({label: 'Preview', icon: 'Play', variant: 'primary'}) +
NW.Button({label: 'Deploy', icon: 'Rocket', variant: 'dark'}) +
NW.Button({label: 'Review', icon: 'CubeFocus'}) +
NW.Button({label: 'Cancel', variant: 'ghost'})
```

| Option | Values |
| --- | --- |
| `variant` | `outline` by default, `primary`, `dark`, `ghost`, `danger`, `danger-outline` |
| `size` | `md` 34, `sm` 28, `lg` 36 for a page header |
| `icon`, `trail` | An icon name, before or after the label |
| `loading` | Swaps the icon for a spinner and ignores clicks |
| `full` | Fills its container |

Keep the button's width still while it works. Set `min-width` to its current width, then change the label to "Publishing".

`danger` is for the button that does the damage, inside the confirmation. `danger-outline` is for the one that opens it.

### Icon buttons

```js live
NW.IconButton({icon: 'Rocket', label: 'Deploy'}) +
NW.IconButton({icon: 'GitBranch', label: 'Branch this idea'}) +
NW.IconButton({icon: 'ArrowClockwise', label: 'Reload', variant: 'ghost', kbd: '⌘R'}) +
NW.IconButton({icon: 'ArrowUp', label: 'Send', variant: 'primary'})
```

`label` is required. It names the button for screen readers and becomes its tooltip, and `kbd` adds a shortcut to that tooltip. Variants are `outline`, `ghost`, `tint`, `clear`, `accept`, `primary` and `dark`. Sizes are `xs` 20, `sm` 28 and `md` 34. `pressed: true` or `false` makes it a toggle, `round: true` makes it a circle.

### Small ones

```js live
NW.Chip({label: 'Github to Mobile App', img: 'github'}) +
NW.Pill({label: 'Building', n: 3, on: true}) +
NW.PillX('Last 7 days') +
NW.Trigger({label: 'Remote Session', icon: 'Cloud'}) +
NW.Copy('com.travelapp.ios')
```

- `NW.Chip` is a starting point or a suggestion.
- `NW.Pill` is a filter. `n` is its count and `on` marks it active.
- `NW.PillX` is a filter already applied. Listen for a click on `[data-rm]` to remove it.
- `NW.Trigger` is quiet text that opens a menu, as under the composer.
- `NW.Copy` holds a value and copies it. Add `data-copy="text"` to any button of your own for the same behavior.

## Choices

### Switches

```js live
NW.Mode('build') + NW.Platform('ios') +
NW.TextSeg(['App', 'Photos', 'Videos'], 'App', 'Artifact type')
```

- `NW.Mode(value)` is Build, Plan and Ask, always in that order.
- `NW.Platform(value, count)` is iOS and Android, plus Web when `count` is 3.
- `NW.Effort(value)` is Low, Medium, High and Max. It belongs inside a menu and fills its width.
- `NW.TextSeg(items, value, label, options)` is for words. An item can be a string or `[value, label, null, count]`. Options are `size: 'sm'`, `disabled` and `attrs`.

Use a switch for two or three views of the same thing. From four up, use tabs or a select.

### On, off and one of many

```js live
NW.Toggle({on: true, label: 'Suggest ideas'}) +
NW.Check({on: true, label: 'Privacy policy URL'}) +
NW.Check({on: 'mixed', size: 'sm', label: 'Select all'}) +
NW.Select({value: 'iOS 26.3', options: ['iOS 26.3', 'iOS 26.2', 'iOS 26.1']}) +
NW.Select({placeholder: 'Choose a device', options: ['iPhone 17', 'Pixel 10'], icon: 'DeviceMobileCamera', w: 170})
```

A toggle takes effect the moment it moves. If the change waits for Save, use a checkbox. `NW.Check` is a radio button with `radio: true`; put the group in an element with `role="radiogroup"`.

`NW.Select` takes `variant` (`outline`, `filled`, `ghost`), `size` (`sm`, `md`, `lg`), `error` and a fixed width in `w`. Options can be strings or `{v, label, icon}`.

### Settings rows

```js live block
`<div class="set">
  <div><span><b>Run sessions</b><small>Remote sessions keep going when you close your computer</small></span>
    ${NW.Select({value: 'Remote', options: [{v: 'Remote', label: 'Remote', icon: 'Cloud'}, {v: 'Local', label: 'Local', icon: 'Laptop'}]})}</div>
  <div><span><b>Suggest ideas</b><small>Newly proposes features from how people use your app</small></span>
    ${NW.Toggle({on: true, label: 'Suggest ideas'})}</div>
</div>`
```

### Hearing the change

Switches, toggles, checkboxes, selects and tabs all send one event, `nw`, with the new value in `detail.value`. It bubbles, so one listener can cover a page:

```js
document.addEventListener('nw', e => {
  if (e.target.matches('[data-save-ideas]')) save(e.detail.value); // true or false
  if (e.target.matches('.seg.modes')) setMode(e.detail.value);     // 'build', 'plan' or 'ask'
});
```

Buttons send an ordinary `click` and fields an ordinary `input`. To move a switch from code, call `NW.segSet(element, value)`, and add `true` as a third argument to move it without sending the event.

## Menus

`NW.openMenu(anchor, items, options)` opens under the button you give it and handles arrow keys, typing to jump, Escape and clicks outside.

```js run
NW.openMenu(button, [
  {label: 'Rename', icon: 'PencilSimple', kb: 'R'},
  {label: 'Pin', icon: 'PushPin', kb: 'P'},
  {label: 'Run on', icon: 'Cloud', menu: [
    {label: 'Remote', icon: 'Cloud', kind: 'radio', on: true},
    {label: 'Local', icon: 'Laptop', kind: 'radio'}]},
  '-',
  {label: 'Delete', icon: 'TrashSimple', danger: true}
], {onPick: value => NW.toast({title: value})});
```

| In an item | What it does |
| --- | --- |
| `label`, `icon`, `sub` | The text, its icon, and a second line that explains it |
| `v` | The value sent to `onPick`. Without it, the label is sent |
| `kind` | `radio` for one choice, `check` for several. A `check` menu stays open |
| `on`, `disabled`, `danger` | Selected, unavailable, loses something |
| `menu` | A list, or a function that returns one, opened to the side |
| `kb`, `n` | A shortcut or a count at the end of the row |
| `'-'`, `{cap: 'Model'}` | A dividing line, a small heading |

Options: `w` sets the width (200 by default), `side: 'top'` opens upward, `align: 'end'` lines up the right edges. Return `true` from `onPick` to keep the menu open.

Give the button `aria-haspopup="menu"` and `aria-expanded="false"`. For a panel that isn't a list, such as a search, use `NW.pop(anchor, html, options)`.

## Fields

```js live block
NW.Field({label: 'App name', body: NW.Input({value: 'Travel App', attrs: {'aria-label': 'App name'}})}) +
NW.Field({label: 'Bundle ID', tone: 'bad', msg: 'Use only letters, numbers, dots and hyphens, such as com.travelapp.ios',
  body: NW.Input({value: 'com.travel app', attrs: {'aria-label': 'Bundle ID'}})})
```

`NW.Field` draws the label above and the message below. `tone` is `bad` or `ok`. Its label is only text, so give the input an `aria-label` as well.

`NW.Input` takes `icon`, `pre` for a fixed start such as `https://`, `clear: true` for a button that empties it, `ro` for read only, `type`, and `size: 'sm'`.

A longer field is markup:

```html live block
<div class="fld">
  <span class="lab"><span>Note for testers</span><span>Optional</span></span>
  <div class="ta"><textarea aria-label="Note for testers" placeholder="What should they try first?"></textarea></div>
</div>
```

Add `bad` beside `fld` when it's wrong. Check a field when the person leaves it or submits, and clear the error as soon as they fix it.

## Getting around

```js live
`<nav class="nav" aria-label="Project">
  <button type="button" class="ni" aria-current="page"><span class="t">${NW.I('Hammer')}</span>Create</button>
  <button type="button" class="ni"><span class="t">${NW.I('Rocket')}</span>Deploy</button>
  <button type="button" class="ni"><span class="t">${NW.I('ChartPie')}</span>Analytics<span class="e">3</span></button>
  <button type="button" class="ni"><span class="t">${NW.I('SlidersHorizontal')}</span>Settings</button>
</nav>` +
`<div class="sess">
  <div class="rows">
    <div class="si" aria-current="true"><span class="t">${NW.I('Cloud')}</span><span class="nm">New Navigation Bar</span></div>
    <div class="si run"><span class="t">${NW.I('Cloud')}</span><span class="nm">Offline Maps</span></div>
    <div class="si"><span class="t">${NW.I('Laptop')}</span><span class="nm">Collapsible Side Panel</span><span class="st">Failed</span></div>
  </div>
</div>`
```

In a session row the icon says where it runs: a cloud or a laptop. Add `run` while the agent is working, and `unread` when there's a reply nobody has seen.

```js live block
NW.Tabs({value: 'listing', label: 'Release', items: [['setup', 'Setup'], ['listing', 'Listing'], ['testers', 'Testers', 12]]})
```

A tab is `[value, label, count, disabled]`.

## The chat bar

```js live block
NW.ChatBar({mode: 'build'})
```

| Option | What it does |
| --- | --- |
| `mode` | `build`, `plan` or `ask`. Sets the switch and the glow |
| `value`, `placeholder` | The message, and the hint: "Build with Newly..." by default |
| `work` | The agent is busy. Stop appears, and Send becomes Add to queue |
| `ready: false` | There is a message but it can't be sent yet |
| `tray` | A strip behind the bar that explains a wait. Build it with `NW.Tray` |
| `media` | How many pictures are attached |
| `always` | Keeps the two-row shape, for panels under 400 wide |
| `rec`, `drop` | Dictating, or a file held over the bar |
| `noGlow` | Turns the glow off |

```js live block
NW.ChatBar({work: true, placeholder: 'Add to queue...', noGlow: true,
  tray: NW.Tray({tone: 'b', text: '2 messages in queue', caret: true, open: true,
    queue: [['build', 'Add a share button to each trip'], ['ask', 'Which screens load the slowest?']]})})
```

Tray tones: `y` connecting, `r` fixing something, `b` queued, `g` finished. `spin: true` adds a spinner.

### Connecting it to a real agent

`live: true` plays a pretend agent, which is right for a demo and wrong for a product. Leave it out and handle three things yourself: Enter, the send button and the stop button.

```js run
const host = document.createElement('div');
button.after(host);
const draw = options => { host.innerHTML = NW.ChatBar(options); NW.ready(host); NW.bars(host); };
const send = () => {
  const text = host.querySelector('textarea').value.trim();
  if (!text) return;
  const mode = host.querySelector('.cb').dataset.mode;
  draw({mode, work: true, placeholder: 'Add to queue...'}); // now call your agent with text and mode
  host.querySelector('textarea').focus();
};
host.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target.matches('textarea')) send(); });
host.addEventListener('click', e => {
  if (e.target.closest('[data-send]')) send();
  if (e.target.closest('[data-stop]')) draw({mode: host.querySelector('.cb').dataset.mode});
});
draw({mode: 'build', value: 'Make the map open on my last trip'});
```

### Its other sizes

```js live block
NW.MiniBar({glow: 'build'}) + NW.Composer()
```

`NW.MiniBar` is the bar shrunk to the mark, for a canvas. On click, replace it with a full bar and move focus into it. `NW.Composer` is the large one for an empty project, with the folder, session and model underneath.

## Conversation

```js live block
`<div class="chat">
  ${NW.ChatHead('New Navigation Bar', 'Deployed')}
  ${NW.UserMsg('Make the map open on my last trip')}
  <div class="am">
    <p>Got it, let me look at how the map loads.</p>
    ${NW.Worked({text: 'Worked for 3m, used 3 tools', steps: [
      ['MagnifyingGlass', 'Searched for MapView', '0.3s'],
      ['PencilSimple', 'MapView.tsx', '+18 -6'],
      ['TerminalWindow', 'npm test', '2.1s']]})}
    <p>The map now opens on the last trip you added.</p>
  </div>
</div>`
```

The person's messages are bubbles on the right. The agent writes straight onto the panel, with no bubble, name or picture.

`NW.Worked` folds away the steps. Set `run: true` while it's going, and the line shimmers. A step is `[icon, text, time, failed]`.

`NW.UserMsg(text, {state: 'sending'})` fades a message that hasn't arrived. With `state: 'failed'`, pass a `note` that has a way to try again.

Ask before anything that leaves the project, such as installing a package or publishing:

```js live block
`<div class="perm">
  <h4>${NW.I('TerminalWindow')}Install a package?</h4>
  <p>Newly needs the camera for scanning passport stamps.</p>
  <pre>npx expo install expo-camera</pre>
  <div class="r">
    ${NW.Button({label: 'Allow', variant: 'primary'})}
    ${NW.Button({label: 'Always allow'})}
    ${NW.Button({label: 'Skip', variant: 'ghost'})}
  </div>
</div>`
```

## The app being made

```js live block
NW.SimView()
```

`NW.SimView()` is the device picker, the phone, its tools and the platform switch, already connected to each other. `NW.SimView({empty: true})` is the state before the first run. The starting and reloading are pretend. For a real simulator, put your stream inside `NW.Phone({s: 'run'})`, over its picture.

On its own, `NW.Phone({s})` draws one state: `run`, `boot`, `build`, `crash`, `off` or `empty`. Add `plat: 'android'` for the other phone. `NW.SimPicker()` is the three wheels, and needs `NW.wheels(root)`.

## Ideas

```js live
NW.Feature({title: 'New Navigation Bar', sel: true,
  body: 'Simplify the navigation bar to three items to help users navigate more efficiently.'}) +
NW.Feature({title: 'Offline Maps', by: 'Added by you', s: 'build', pct: 25, status: 'Building 25%', left: '4 min left'})
```

`s` is the stage. It picks the button:

| `s` | Button | Also pass |
| --- | --- | --- |
| `review` | Review | `body` |
| `queued` | Cancel | `pct: 0`, `status: 'Third in line'` |
| `build` | View Progress | `pct`, `status`, `left`. Use `pct: 'think'` while planning |
| `ready` | Preview & Follow Up, in blue | `pct: 100`, `status: 'Complete'`, `left: 'Ready to Merge'` |
| `failed` | Fix and retry | `pct`, `tone: 'danger'`, `status` with what went wrong |
| `merged` | Undo merge | `pct: 100`, `tone: 'ask'`, `status: 'Merged'` |

A card carries its stage in `data-fc`, and its main button is `[data-fcb]`. Listen for clicks on those.

A card is 256 wide. Cards in a column are 24 apart, and an idea that grows from another sits one column to its right, joined by a line.

`NW.Dots(percent)` is the progress line by itself, and `NW.setDots(element, percent)` moves it. `NW.Detail()` shows how the panel beside the canvas is laid out, with sample text. `NW.Idea()` is the card for a new idea.

## Shipping

```js live
NW.Tree(NW.TREE.slice(0, 1)) +
`<div class="deps" style="flex:1;min-width:280px">
  ${NW.Deploy('App Store - Public', 'AppStoreLogo', 'AppleLogo', '2 hours ago', 'live')}
  ${NW.Deploy('Play Store - Public', 'GooglePlayLogo', 'AndroidLogo', 'Yesterday', 'review')}
  ${NW.Deploy('TestFlight', 'PaperPlane', 'AppleLogo', 'Just now', 'building')}
</div>`
```

`NW.Tree(groups, selected)` lists the places an app can go, and all of them when you leave `groups` out. That is about 600 tall, so give it a column. Blue tiles reach the public. App Store is selected unless you say otherwise: `'Android/Testing'`, or `''` for nothing. A group is `['iOS', 'AppleLogo', [['TestFlight', 'Share with testers', 'PaperPlane']]]`, and a `1` after the icon makes the tile blue.

`NW.Deploy(name, icon, platform, when, status)` is one row of what's already out, and its status is `live`, `testing`, `review`, `building`, `failed` or `removed`. The row has no button, so put a callout under one that failed, with the way to fix it. There is one in [the Deploy page](#looking-back-at-releases).

## Telling people things

Pick by how long the message matters:

| It matters | Use |
| --- | --- |
| For a few seconds, about something they just did | `NW.toast` |
| As long as the page has the problem | A callout, class `call` |
| As long as the item is in that state | A badge, class `bdg`, or `NW.Status` |
| Until there is something to show | An empty state, class `emp` |
| Only if they wonder | A tooltip, `data-tip` on any element |

```js run
NW.toast({
  tone: 'ok', title: 'Merged New Navigation Bar', body: 'It ships with the next build.',
  action: 'Undo', onAction: () => NW.toast({title: 'Merge undone', icon: 'GitMerge'})
});
```

`tone` is `plain`, `ok`, `info`, `warn` or `error`. If the action can be undone, offer Undo here and skip the confirmation.

```js live block
`<div class="call y" role="note">${NW.I('Warning')}
  <div><b>Two screenshots are the wrong size</b><p>Apple asks for 1320 × 2868. Newly can resize them.</p></div>
</div>
<div style="display:flex;gap:6px">
  <span class="bdg b">Building</span> <span class="bdg y">Needs your OK</span> <span class="bdg g">Merged</span>
  <span class="bdg r">Failed</span> <span class="bdg">Draft</span>
</div>`
```

The letters are the same everywhere: `b` running, `y` needs you, `g` done, `r` broken. They work on `call`, `bdg` and `dot`, and on a toast's or a row's `tile`. Add `sm` to a badge for a table.

```js live
`<div class="emp">
  ${NW.I('CubeFocusLight', 24)}
  <h4>App preview</h4><p>Run and test your app here.</p>
  ${NW.Button({label: 'Run', icon: 'Play', variant: 'primary'})}
</div>`
```

## Over the page

```js run
NW.openLayer(`<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="ask-delete" style="--w:380px">
  <h3 id="ask-delete">Delete Travel App?</h3>
  <p class="sub">Its 14 sessions and every build go with it. The version in the App Store stays up.</p>
  <div class="f">
    ${NW.Button({label: 'Cancel', variant: 'ghost', attrs: {'data-close': true, 'data-first': true}})}
    ${NW.Button({label: 'Delete project', variant: 'danger', attrs: {'data-close': true}})}
  </div>
</div>`);
```

`NW.openLayer` adds the backdrop, traps Tab, closes on Escape and returns focus to where it was. Anything with `data-close` closes it. `data-first` takes focus when it opens, unless the layer has a field. `--w` is the width: 340, 440, 600 or 800.

The button that confirms says what it does, and its color matches: `primary` for an ordinary next step, `dark` to publish, `danger` when something is lost.

For something tall, open a drawer:

```js run
NW.openLayer(`<aside class="drawer slide" role="dialog" aria-modal="true" aria-label="New Navigation Bar">
  ${NW.DetailBody()}
</aside>`, {drawer: true});
```

Choose the lightest thing that works: first a menu, then a panel beside the content, then a drawer, and a modal only when nothing else may happen until it's answered.

## Lists and numbers

```js live block
`<div class="lst">
  <div class="h">Waiting on you<span class="n">2</span></div>
  <button type="button" class="lr">
    <span class="tile">${NW.I('Warning')}</span><div>Offline Maps<small>Needs your OK</small></div>
    <span class="end"><span class="dot y"></span>${NW.I('CaretRight')}</span>
  </button>
  <button type="button" class="lr">
    <span class="tile">${NW.I('Bug')}</span><div>Apple Watch App<small>Build error</small></div>
    <span class="end"><span class="dot r"></span>${NW.I('CaretRight')}</span>
  </button>
</div>`
```

| Class | Draws |
| --- | --- |
| `lst` with `lr` rows | A titled list in a box |
| `tbl` | A table. Put it in `<div class="tbl"><div class="sc"><table>`, and mark number cells `nu` |
| `card quiet` | A tinted box that groups facts |
| `card raise` | A card you can open. Make it a `button` |
| `pr` | A project row with a tile, two lines and an arrow that shows on hover |
| `ban` | The wide card that offers the last project again |
| `sk` | A block that shimmers while content loads. Size it to what will replace it |

## A whole screen

The kit has no class for the window, so here it is. The numbers are the ones in [Plan](plan.md).

```css live
.win{display:flex;gap:6px;box-sizing:border-box;width:1280px;height:832px;padding:5.5px;border:.5px solid var(--k20);border-radius:var(--s16);corner-shape:var(--smooth);background:light-dark(rgb(255 255 255/.7),rgb(28 28 30/.7));box-shadow:var(--sh-window)}
.win-side{flex:none;display:flex;flex-direction:column;gap:16px;width:200px;padding:4px}
.win-side .end{margin-top:auto}
.pane{position:relative;flex:1;min-width:0;padding:47.5px;border:.5px solid var(--k10);border-radius:10px;background:var(--panel);overflow:hidden}
.pane.talk{flex:0 0 550px;border-radius:16px;padding:47.5px 35.5px}
.pane.detail{flex:0 0 363px;padding:47.5px 23.5px}
.pane.canvas{border-radius:24px 10px 10px 24px}
.pane.bare{display:grid;place-items:center;border-color:transparent;background:none}
.pane.page{display:flex;flex-direction:column;gap:48px;padding:23.5px}
.pane h2{margin:0;font-size:16px;line-height:19px;font-weight:400;letter-spacing:-.02em}
.pane h3{margin:0 0 16px;font-size:14px;line-height:17px;font-weight:400}
.pane .top{display:flex;justify-content:space-between;margin-bottom:24px;font-size:12px;color:var(--k50)}
.pane .top h2{color:var(--k100)}
.pane .acts{display:flex;gap:6px}
.pane .tools{position:absolute;top:5.5px;left:5.5px;right:5.5px;display:flex;justify-content:space-between;--i:16px}
.pane .talkbar{position:absolute;left:36px;right:36px;bottom:36px}
.pane .talkbar.small{left:50%;right:auto;bottom:20px;translate:-50% 0}
.pane .talkbar .cb{width:100%}
```

The toolbar's buttons are 28 around a 16 icon, which is why they sit at 6 and their icons at 12.

### Talking through a change

```js live window
`<div class="win">
  <aside class="win-side">
    <div class="lights"><button type="button" class="c" aria-label="Close"></button><button type="button" class="m" aria-label="Minimize"></button><button type="button" class="z" aria-label="Zoom"></button></div>
    <button type="button" class="proj"><span class="lg">${NW.Logo(19.7)}</span><span><b>Travel App${NW.I('CaretDown')}</b><small>Published</small></span></button>
    <nav class="nav" aria-label="Travel App">
      <button type="button" class="ni" aria-current="page"><span class="t">${NW.I('Hammer')}</span>Create</button>
      <button type="button" class="ni"><span class="t">${NW.I('Rocket')}</span>Deploy</button>
      <button type="button" class="ni"><span class="t">${NW.I('ChartPie')}</span>Analytics</button>
      <button type="button" class="ni"><span class="t">${NW.I('SlidersHorizontal')}</span>Settings</button>
    </nav>
    <button type="button" class="who end">${NW.Avatar({name: 'Maya Chen', size: 32})}<span style="text-align:left"><b>Maya Chen${NW.I('CaretDown')}</b><small>Agent plan</small></span></button>
  </aside>
  <section class="pane talk" aria-label="Conversation">
    <div class="tools">
      ${NW.IconButton({icon: 'TextOutdent', label: 'Hide the sidebar', variant: 'ghost', size: 'sm'})}
      ${NW.IconButton({icon: 'DotsThree', label: 'More', variant: 'ghost', size: 'sm'})}
    </div>
    <div class="chat">
      ${NW.ChatHead('New Navigation Bar', 'Deployed')}
      ${NW.UserMsg('Make the map open on my last trip', {acts: false})}
      <div class="am"><p>Got it, let me look at how the map loads.</p>
        ${NW.Worked({text: 'Worked for 3m, used 3 tools', steps: [['PencilSimple', 'MapView.tsx', '+18 -6']]})}
        <p>The map now opens on the last trip you added.</p></div>
    </div>
    <div class="talkbar">${NW.ChatBar({mode: 'build'})}</div>
  </section>
  <section class="pane bare" aria-label="Simulator">${NW.SimView()}</section>
</div>`
```

### Choosing what to build next

The bar shrinks on the canvas, because the cards are the point. The sidebar doesn't change, so it's left out here:

```js live window
`<div class="win" style="width:1074px">
  <!-- the same sidebar goes here -->
  <section class="pane canvas" aria-label="Features">
    <h2 style="margin-bottom:24px">Features</h2>
    <div class="flow">
      <div style="grid-column:1;grid-row:1">${NW.Feature({title: 'New Navigation Bar', body: 'Simplify the navigation bar to three items to help users navigate more efficiently.', sel: true})}</div>
      <div class="lnk"></div>
      <div style="grid-column:3;grid-row:1">${NW.Feature({title: 'Dedicated Profile Tab', by: 'Proposed by you', s: 'ready', pct: 100, status: 'Complete', left: 'Ready to Merge'})}</div>
      <div style="grid-column:3;grid-row:2">${NW.Feature({title: 'Liquid Glass Styling', by: 'Proposed by you', s: 'build', pct: 25, status: 'Building 25%', left: '4 min left'})}</div>
    </div>
    <div class="talkbar small">${NW.MiniBar()}</div>
  </section>
  <section class="pane detail" aria-label="New Navigation Bar">
    <div class="tools">
      ${NW.IconButton({icon: 'X', label: 'Close', variant: 'ghost', size: 'sm'})}
      ${NW.IconButton({icon: 'SidebarSimple', label: 'Hide this panel', variant: 'ghost', size: 'sm'})}
    </div>
    <div class="det" style="width:auto;padding:0;border:0;background:none">${NW.DetailBody()}</div>
    <div class="talkbar" style="left:18px;right:18px;bottom:20px">${NW.ChatBar({always: true, placeholder: 'Tweak this idea...'})}</div>
  </section>
</div>`
```

### Looking back at releases

A full page, again without its sidebar. The header holds the one blue button, and the failed release says what to do:

```js live window
`<div class="win" style="width:1074px">
  <section class="pane page" aria-label="Deploy">
    <header>
      <div class="top"><h2>Deploy</h2>Travel App v1.2.0</div>
      <div class="acts">
        ${NW.Button({label: 'New Release', icon: 'PlusCircle', variant: 'primary', size: 'lg'})}
        ${NW.Button({label: 'Screenshots', icon: 'Camera', size: 'lg', attrs: {style: 'font-weight:400'}})}
      </div>
    </header>
    <div>
      <h3>Test your app</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr">
        ${NW.Tree([['iOS', 'AppleLogo', [
          ['TestFlight', 'Share with testers', 'PaperPlane'],
          ['Emulator', 'Test on your computer', 'DeviceMobileCamera']]]], '')}
        ${NW.Tree([['Android', 'AndroidLogo', [
          ['Testing', 'Share with testers', 'Flask'],
          ['Sideload', 'APK/AAB', 'BoxArrowDown']]]], '')}
      </div>
    </div>
    <div>
      <h3>Previous Deployments</h3>
      <div class="deps">
        ${NW.Deploy('App Store - Public', 'AppStoreLogo', 'AppleLogo', '2 hours ago', 'live')}
        ${NW.Deploy('Play Store - Public', 'GooglePlayLogo', 'AndroidLogo', 'Yesterday', 'review')}
        ${NW.Deploy('TestFlight', 'PaperPlane', 'AppleLogo', 'Yesterday', 'failed')}
        <div class="call r" role="note">${NW.I('WarningCircle')}
          <div><b>Couldn't reach TestFlight</b><p>Sign in to App Store Connect again, then retry the upload.</p></div>
          ${NW.Button({label: 'Sign in', size: 'sm'})}
        </div>
      </div>
    </div>
    <div class="talkbar small">${NW.MiniBar()}</div>
  </section>
</div>`
```

## In React, or anything else

There is no React package. The code strip in the showcase's playground is shorthand, so don't import from it. What you can rely on is the class names, and a component is a thin layer over them:

```jsx
// icon is any Phosphor Regular component
import {CircleNotch} from '@phosphor-icons/react';

export function Button({variant = 'outline', size = 'md', icon: Icon, loading, children, ...rest}) {
  return (
    <button type="button" aria-busy={loading || undefined}
      className={`btn ${variant}${size === 'md' ? '' : ' ' + size}`} {...rest}>
      {loading
        ? <span className="lead"><CircleNotch className="ic spin" /></span>
        : Icon && <span className="lead"><Icon className="ic" /></span>}
      <span className="tx">{children}</span>
    </button>
  );
}
```

To find the markup for any control, call its function in the console and read what it returns: `NW.Toggle({on: true, label: 'Suggest ideas'})`.

Keep `tokens.css` and `ui.css` exactly as they are. Use your framework's state for what's open, selected or loading, and set it with the same attributes the kit uses: `aria-checked`, `aria-pressed`, `aria-selected`, `aria-current`, `aria-expanded` and `aria-busy`. The styles follow those, so a control that looks right is also described correctly to a screen reader.

Don't load `ui.js` on a page where your framework draws the same controls. Its listeners would change the attributes a second time.

When something isn't covered here, try [Ask](ask.md).
