# Newly controls

A live showcase of Newly's components, their states and the tokens behind them.

It is plain HTML, CSS and JavaScript with no build step. To run it locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## For agents

The [For agents](https://nomnomburger.github.io/newly-controls/agents/) page teaches an agent to design and build in Newly's style. It reads three files, which you can also give to an agent directly:

- [agents/plan.md](agents/plan.md): how a screen is put together
- [agents/build.md](agents/build.md): the code for every control, with examples that run on the page
- [agents/ask.md](agents/ask.md): values, icons, states and fixes

[AGENTS.md](AGENTS.md) points an agent working in this repository to the same three.

## Files

| File | What it holds |
| --- | --- |
| `tokens.css` | Colors, shadows, corners and motion, in light and dark |
| `ui.css` | Component styles |
| `page.css` | Layout of the showcase page |
| `icons.js` | Icons, mostly Phosphor Regular |
| `ui.js` | Base controls: buttons, switches, menus, fields, overlays |
| `product.js` | Chat bar, conversation, simulator, deploy and feature cards |
| `sections.js` | What each section shows |
| `page.js` | Playground, navigation and demo behavior |
| `agents/` | The For agents page and the files it reads |
