# Coffee Personality Quiz — Requirements

## Overview
A "What's Your Coffee Personality?" quiz for Basecamp Coffee. Customers answer lifestyle questions and get a personality type + drink recommendation at the end.

---

## Personality → Coffee Pairings (4 results)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Health Nut | Oat Milk Americano | "Wellness in every sip" |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |

---

## Result Display
**Single recommendation** — show the top personality only.
Example: "You're a Zen Minimalist! Your coffee: Black Coffee, Single Origin."

---

## Visual Style
**Warm & Cozy** (Style 4)
- Background: warm cream/sand tones (#f5ede0)
- Card: soft white (#fffaf4) with subtle border
- Accent color: warm brown (#a0784a)
- Typography: Lora serif for headings, Inter for body
- Rounded corners, soft shadows
- Feels like a cozy coffee shop, not a tech product

---

## Images
None for now — can add later during iteration.

---

## Icons
None — text-only answer options.

---

## Quiz Questions (6 questions, lifestyle & preferences style)

### Q1: It's Friday night. What are you most likely doing?
- Hitting the gym or a fitness class → **Health Nut**
- Trying that new dessert place everyone's been talking about → **Sweet Enthusiast**
- Home by 9, tea in hand, early bedtime → **Zen Minimalist**
- Out until 2am, you'll figure out tomorrow, tomorrow → **Night Owl**

### Q2: What does your ideal Sunday morning look like?
- Up early, workout done by 7am → **Health Nut**
- Slow start, pastry, and something good on TV → **Sweet Enthusiast**
- Quiet, no plans, just existing peacefully → **Zen Minimalist**
- Recovering from last night with zero regrets → **Night Owl**

### Q3: How do you take your vacation?
- Active trip — hiking, cycling, lots of steps → **Health Nut**
- Food tour — the whole trip planned around restaurants → **Sweet Enthusiast**
- Somewhere remote and quiet, fully offline → **Zen Minimalist**
- Spontaneous, booked last minute, figure it out when you land → **Night Owl**

### Q4: What's your relationship with your phone?
- Fitness apps, step counter, sleep tracker → **Health Nut**
- Food delivery, dessert spots saved, restaurant wishlists → **Sweet Enthusiast**
- Do Not Not Mode on, notifications off, one app at a time → **Zen Minimalist**
- Fully alive from 10pm–2am, dead before noon → **Night Owl**

### Q5: Pick a work style that sounds most like you:
- Calendar blocked, standing desk, water bottle always full → **Health Nut**
- Snacks nearby, reward yourself after every task → **Sweet Enthusiast**
- Deep focus, minimal meetings, long uninterrupted stretches → **Zen Minimalist**
- Deadline pressure is your love language, best work after dark → **Night Owl**

### Q6: What do people say about you most?
- "How do you have so much energy?" → **Health Nut**
- "You always know the best places to eat" → **Sweet Enthusiast**
- "You're so calm, nothing rattles you" → **Zen Minimalist**
- "How are you functioning right now?" → **Night Owl**

---

## Answer → Personality Mapping Summary

| Answer leans toward | Maps to |
|---------------------|---------|
| Health, energy, fitness, early mornings | Health Nut |
| Sweet, indulgent, food-focused, treats | Sweet Enthusiast |
| Calm, minimal, quiet, focused | Zen Minimalist |
| Late nights, spontaneous, deadline-driven | Night Owl |

---

## Tech Stack
- Next.js (React framework)
- TypeScript
- Tailwind CSS
- No external quiz library — custom built
