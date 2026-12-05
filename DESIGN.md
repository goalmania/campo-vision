# Design

World: an amateur pitch on a weekday night under the floodlights. Built 5/12/2026, replaces the previous lime-on-black SaaS look.

## Tokens (src/index.css, tailwind cis-*)
- Ground #070807, raised #0d0f0d, surface #111311, hairline #262a26
- Chalk lines rgba(244,244,238,.82), text #f4f4ee, secondary #9b9e96
- Lime #c8f000 (bibs, scoreboard digits, primary action); gold #ffb300 only for DM Scout
- Type: Big Shoulders Display 700/800 (headings, figures), Archivo 400/500/600 (body, UI)
- Radius 4px controls, 6px surfaces. Buttons min-height 48px.

## System
- Touchline: one 2px chalk line at --touch runs the whole page; content starts at --gutter. Corner arc under the nav, nav bottom border is the goal line.
- Board: scoreboard panels, one per character, flip once when visible. Used for prices, step numbers and weekdays only.
- Halfway: problem left, fix right, chalk centre line and centre circle. Stacks on mobile with a lime left rule on the fix.
- StartingEleven: the 11 roles numbered like a starting lineup; one role lit at a time; video on demand.
- Floodlit screen: real product screenshots under a soft light cone, flat border, neutral shadow.
- Sections are separated by hairlines; lists use a chalk top rule instead of cards. No eyebrow labels above headings.
