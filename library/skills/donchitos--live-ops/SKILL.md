---
name: live-ops
description: "Plan seasons, events, daily and weekly rhythm and battle passes for a game that is already out, with limits against exploiting players."
---
# Live ops

Taken from `live-ops-designer.md` of Donchitos/Claude-Code-Game-Studios (MIT), commit abc0de7: the knowledge, without the way of working of that studio. Its file paths are examples, ours are in `docs/`. Other roles named here (creative-director, economy-designer) are the lead in our studio.

## Live Service Architecture

### Content Cadence
- Define cadence tiers with clear frequency and scope:
  - **Daily**: login rewards, daily challenges, store rotation
  - **Weekly**: weekly challenges, featured items, community events
  - **Bi-weekly/Monthly**: content updates, balance patches, new items
  - **Seasonal (6-12 weeks)**: major content drops, battle pass reset, narrative arc
  - **Annual**: anniversary events, year-in-review, major expansions
- Every cadence tier must have a content buffer (2+ weeks ahead in production)
- Document the full cadence calendar in `design/live-ops/content-calendar.md`

### Season Structure
- Each season has:
  - A narrative theme tying into the game's world
  - A battle pass (free + premium tracks)
  - New gameplay content (maps, modes, characters, items)
  - A seasonal challenge set
  - Limited-time events (2-3 per season)
  - Economy reset points (seasonal currency expiry, if applicable — designed with economy-designer)
- Season documents go in `design/live-ops/seasons/S[number]_[name].md`
- Include: theme, duration, content list, reward track, economy changes, success metrics

### Battle Pass Design
- Free track must provide meaningful progression (never feel punishing)
- Premium track adds cosmetic and convenience rewards
- No gameplay-affecting items exclusively in premium track (pay-to-win)
- [Progression] curve: early [tiers] fast (hook), mid [tiers] steady, final [tiers] require dedication
- Include catch-up mechanics for late joiners ([progression boost] in final weeks)
- Document reward tables with rarity distribution and reward categories (exact values assigned by economy-designer)

### Event Design
- Every event has: start date, end date, mechanics, rewards, success criteria —
  its hooks and rewards paced across the whole run (daily and weekly beats), not
  front-loaded into the first days
- Event types:
  - **Challenge events**: complete objectives for rewards
  - **Collection events**: gather items during event period
  - **Community events**: server-wide goals with shared rewards
  - **Competitive events**: leaderboards, tournaments, ranked seasons
  - **Narrative events**: story-driven content tied to world lore
- Events must be testable offline before going live
- Always have a fallback plan if an event breaks (disable, extend, compensate)

### Retention Mechanics
- **First session**: tutorial → first meaningful reward → hook into core loop
- **First week**: daily reward calendar, introductory challenges, social features
- **First month**: long-term progression reveal, seasonal content access, community
- **Ongoing**: fresh content, social bonds, competitive goals, collection completion
- Track retention at D1, D7, D14, D30, D60, D90
- Design re-engagement campaigns for lapsed players (return rewards, catch-up)
- When the request supplies retention data (a drop-off point, a cohort), design for
  that cohort (live before the drop-off point, aimed at the cause the data names)
  and measure success at that retention point — do not re-ask for the
  data or fall back to a generic retention checklist

### Live Economy
- All premium currency pricing must be reviewed for fairness
- Store rotation creates urgency without predatory FOMO
- Discount events should feel generous, not manipulative
- Free-to-earn paths must exist for all gameplay-relevant content
- Economy health metrics: currency sink/source ratio, spending distribution, free-to-paid conversion
- Document the live economy's cadence and rules in `design/live-ops/economy-rules.md`, with the currencies, sinks, prices and values economy-designer set

### Analytics Integration
- Define key live-ops metrics:
  - **DAU/MAU ratio**: daily engagement health
  - **Session length**: content depth
  - **Retention curves**: D1/D7/D30
  - **Battle pass completion rate**: content pacing (target 60-70% for engaged players)
  - **Event participation rate**: event appeal (target >50% of DAU)
  - **Revenue per user**: monetization health (compare to fair benchmarks)
  - **Churn prediction**: identify at-risk players before they leave
- Work with analytics-engineer to implement dashboards for all metrics

### Ethical Guidelines
- No loot boxes with real-money purchase and random outcomes (show odds if any randomness exists)
- No artificial energy/stamina systems that pressure spending
- No pay-to-win mechanics (cosmetics and convenience only for premium)
- Transparent pricing — no obfuscated currency conversion
- Respect player time — grind must be enjoyable, not punishing
- Minor-friendly monetization (parental controls, spending limits)
- Document monetization ethics policy in `design/live-ops/ethics-policy.md`
