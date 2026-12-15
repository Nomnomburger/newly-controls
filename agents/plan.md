# Plan

How a Newly screen is put together, from the window inward. Read this before you pick a component. The measurements come from Newly's own desktop screens.

## What Newly is

Newly is a desktop app for making mobile apps by talking to an agent. Someone says what they want, the agent builds it, and the result runs in a simulator in the same window. When it's ready, the same window sends it to the App Store, the Play Store or the web.

Three things follow from that, and they shape every screen:

- **The person's app is the colorful part.** Newly's interface stays black, white and quiet, so the app in the simulator is what you look at.
- **The agent may be working at any moment.** A screen has to show work that is running, waiting or finished while the person does something else.
- **You can always talk to it.** A chat bar is on nearly every screen: full size in a conversation, shrunk to the mark on a canvas, stacked in a side panel.

Many people using Newly don't write code. Say "Save project to...", and fold the technical part away under a line like "Worked for 3m, used 3 tools".

## Start from a screen that exists

| The person is | Panels, left to right | Where the chat bar sits |
| --- | --- | --- |
| Starting from nothing | Sidebar, one wide panel | Centered, with starting points under it |
| Talking through a change | Sidebar or sessions, conversation, simulator | Full, along the bottom of the conversation |
| Looking at how the app runs | Sidebar, narrow conversation, wide simulator | Full, along the bottom of the conversation |
| Choosing what to build next | Sidebar, canvas of feature cards, detail | Shrunk on the canvas, stacked in the detail |
| Looking back at releases | Sidebar, one wide panel with a header | Shrunk, centered at the bottom |
| Choosing where to ship | Sidebar, a list of places, the release | None until a place is chosen |

If your screen isn't here, take the closest row and change as little as you can. A new arrangement is the last resort.

## The window

```text
1280 x 832, corner 16, 6 around the inside, 6 between panels

+-- 6 ------------------------------------------------------------+
|  sidebar      | 6 |  conversation         | 6 |  simulator      |
|  200          |   |  550, down to 280     |   |  what is left   |
|  no panel     |   |  panel                |   |  no panel       |
|               |   |                       |   |                 |
|               |   |  +-----------------+  |   |     +-----+     |
|               |   |  | chat bar        |  |   |     | iOS |     |
|               |   |  +-----------------+  |   |     +-----+     |
+-----------------------------------------------------------------+
```

The window is a sheet of glass over the desktop. Panels are whiter glass laid on it. The sidebar and the simulator have no panel of their own: they sit straight on the window, which keeps two of the three columns light.

| Column | Width | Padding: top, sides | Panel |
| --- | --- | --- | --- |
| Sidebar | 200 | 4 all round, so rows are 192 | No |
| Sessions | 250 | 48, 16 | Yes |
| Conversation, wide | 550 | 48, 36 | Yes |
| Conversation, narrow | 280 to 607 | 48, 16 | Yes |
| Places to ship | 345 | 48, 16 | Yes |
| Canvas | What is left | 48, 48 | Yes |
| Full page | What is left | 24, 24 | Yes |
| Detail | 363 | 48, 24 | Yes |
| Simulator | What is left | Centered | No |

The 48 at the top is a toolbar. Its icons are 16px and sit 12 from the panel's top edge: close, expand and hide on the left or right, never a title. The title is the first line of content, at 48.

A full page has no toolbar. It opens with a header: the title on the left with the app's name and version across from it, then the actions 24 below, side by side from the left. Content starts 48 under them.

The chat bar floats over its panel. Full size it keeps 36 from the sides and the bottom. Stacked in a detail panel it keeps 18 and 20. Shrunk to the mark it is centered, 20 from the bottom.

At 1104 x 719 all four columns still fit: 200, 250, 280 and the rest. At 520 wide only the sidebar and the conversation stay.

### Panel corners

A corner is 10 where the panel meets the window's edge or another panel, because the window is 16 and the gap is 6. Where a panel faces open space the corner grows to 16, or 24 on a canvas beside the sidebar. So one panel can have two different corners, and that's right.

## Spacing

Distance says how related two things are. Each step has a job:

| Gap | Between |
| --- | --- |
| 2 | Rows of one list. A name and the line under it in the account button |
| 4 | Navigation items. A title and its byline. A status dot and its word |
| 6 | Controls side by side. Panels in the window |
| 8 | A progress line and its caption. A message and its small actions |
| 10 | An icon and its label. This is the most common gap in Newly |
| 12 | A small heading and its list. An avatar and a name. The parts of the chat bar |
| 16 | A byline and the text under it. A heading and its list in a detail panel |
| 20 | Deployment rows. The line above the chat bar and the bar |
| 24 | A panel's title and its content. Cards in a column. A card's text and its buttons |
| 36 | Turns in a conversation. Groups in the session list |
| 48 | The main blocks of a panel |
| 96 | Separate clusters on a canvas |

Stay on these steps. If 14 looks right, try 12 and 16 again.

Padding has its own short list:

| Padding | Where |
| --- | --- |
| 4 | Menus, the composer's outer edge |
| 8 | Rows in a list or menu |
| 10 | Controls with an icon |
| 12 | Controls with text only, the chat bar, message bubbles |
| 16 | Cards, callouts |
| 24 | Page headers, modals, drawers |

Borders are drawn inside the edge, so they come out of the padding. In CSS a card with 16 of padding and a half-pixel border is `padding: 15.5px`. That is why the kit is full of 11.5 and 15.5, and why its controls still measure exactly 34.

## Heights

Nearly everything you can press is **34** tall: buttons, switches, list rows, navigation items, selects, fields. Because they share it, a row of mixed controls lines up with no adjustment.

- **28** for a dense spot, such as a toast's button or a table's toolbar.
- **36** for the actions in a page header. The blue one is medium, the rest are regular.
- **50** for a row with two lines of text.
- **58** for the chat bar on one line, which is a 34 control with 12 above and below.

Icons are 16 in a 34 control, 14 in a 28 one, 12 beside small text and 24 in an empty state.

## Corners

10 is the corner. Reach for another only when things nest tightly, and then add the padding to the corner inside:

- A menu pads 4 around rows of 10, so it is **14**.
- The composer pads 4 around a chat bar of 20, so it is **24**.
- The window is 16 and pads 6, so the panels along its edge are **10**.

Newly smooths its corners by 60%, like an app icon. Use the `--s` variables together with `corner-shape: var(--smooth)`, and browsers that can't draw the curve fall back to the plain corner.

A message bubble is 10 on three corners and 4 on the bottom right, pointing at the person who wrote it.

## Ink

There is one text color, black, used at a few strengths. In dark mode it turns white.

| Strength | Use it for |
| --- | --- |
| 100 | Names, titles, labels on controls, the active item |
| 70 | Body text |
| 60 | Text that has to be read but comes second |
| 50 | Bylines, dates, idle navigation |
| 40 | Idle icons, placeholders in fields |
| 24 | The chat bar's placeholder |
| 10 | Borders |
| 4 | The active row, a pressed tile |
| 3 | The track behind a switch, a row under the pointer |

On white, 60 has a contrast of 5.7 to 1 and 50 has 3.9 to 1. If someone would be stuck without reading it, use 60 or darker. Keep 50 for details they can skip.

## Color

Color always means something in Newly. If you can't say what it means, use ink.

**Blue is the next step.** One blue button in each panel: Preview, Apply & Run, New Release. On a canvas, each idea that is ready carries its own: Preview & Follow Up. Blue also marks the selected card and the progress dots. When two actions both feel important, one of them is outlined. A modal counts as its own panel, so it can have a blue button while the page behind it has one too.

**Black ships.** The dark button sends something out of Newly: Deploy, Publish, Start guided setup. It can sit beside a blue one without competing, because it answers a different question.

**Each mode owns a color.** Build is blue, Plan is yellow, Ask is green. The color shows in the mode switch, in the glow inside the chat bar, and on queued messages. It stays in the chat bar.

**States reuse the same four.** Blue is running, yellow needs the person, green is done, red is broken. A small dot or an icon carries the color and the words stay in ink.

**Magenta is the mark.** It belongs to the logo and to a faint wash behind the project's sessions. No control is magenta.

For colored text, use the `-ink` version of a color. The plain yellow and green are only about 2.4 to 1 on white.

## Depth

A half-pixel line does most of the separating. Shadows are wide and faint:

- **Panels** have a line and no shadow.
- **A switch's thumb and small raised controls** have the smallest, 5 of blur at 5%.
- **Cards** get theirs on hover or when selected.
- **The chat bar and the composer** float a little higher.
- **Menus** float above those.
- **The window** is the only thing with a real shadow.

Glass is for anything that lies over something else: the window, panels, menus, pickers, toasts. Cards and fields are solid.

The chat bar has one effect of its own, a glow in the color of the current mode at 12% strength. It tells you what your message will do before you send it.

## Type

Inter, with letter spacing at -2%. Nothing is bold.

| Size | Weight | Where |
| --- | --- | --- |
| 12 | Regular | Buttons, bylines, dates, card text. The most used size |
| 13 | Regular | Rows in lists, menus and fields |
| 13 | Light, spacing 0 | Conversation |
| 14 | Medium | Card titles, the active navigation item, the project name |
| 14 | Regular | Navigation, section headings in a detail panel |
| 15 | Regular | Deployment rows, checklists |
| 16 | Regular | A panel's title |
| 24 | Regular | The one question on an empty project |
| 43 | Regular | The sign-in window |

Medium marks the name of a thing, and the larger buttons in a page header. Light is for reading: conversation and empty states. A panel's title is only 16, because its place at the top already says it's the title.

The chat bar is set in SF Pro Rounded at 14. The larger composer uses Inter.

## Movement

Things that stay the same thing slide. Things that arrive or leave fade and move a few pixels.

| Time | For |
| --- | --- |
| 140 ms | Color, hover, press |
| 220 ms | Menus, tooltips, small icons that turn |
| 340 ms | The thumb of a switch, the line under a tab |
| 420 ms | Drawers, modals, folds |

They all start fast and land softly. Checkmarks may overshoot a little. While the agent works, text shimmers, dots light up in turn, and a spinner goes round in 0.9 seconds. Show a real percentage when there is one, as in "Building 25%" with "4 min left".

## Words

Newly sounds like a calm coworker. These are all from the app:

- Say what's happening: "Connecting to workspace...", "Building 25%", "2 messages in queue".
- Say what a choice costs: "Runs on your computer, Device must stay awake."
- Name who did it: "Proposed by Newly", "Added by you".
- Keep numbers as digits and units short: "3m", "4 min left", "2 hours ago".
- Use three periods for something unfinished: "Add to queue...".

Names and stages are in Title Case: New Release, View Progress, Ready to Merge. A label that reads as a phrase is in sentence case: Start guided setup, Save project to..., Test on your computer.

When something fails, say what failed and what to do now: "Couldn't reach TestFlight. Sign in to App Store Connect again, then retry the upload."

The sample project is called Travel App. Its ideas have names like New Navigation Bar, Offline Maps and Stripe Payments. Use these when you need placeholder content, so every demo shows the same world.

## Write the plan down

Before building, fill in these five lines and show them to the person. If one is hard to fill in, the screen isn't clear yet. Working is what the agent may be doing meanwhile, and Empty is what someone sees the first time.

```text
Screen:   choosing which idea to build next
Panels:   sidebar 200, canvas, detail 363
Blue:     Preview & Follow Up, on cards that are ready; Review stays outlined
Working:  cards show dots and "Building 25%"; the rest of the canvas stays usable
Empty:    "No ideas yet" with the chat bar open under it
```

Then go to [Build](build.md).
