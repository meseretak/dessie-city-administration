# Implementation Plan

## Findings from code exploration

### Header.tsx
- File is complete and well-structured. ONE sticky wrapper (`<div className="sticky top-0 z-50 …">`) already contains both the logo bar and the dark nav bar — **no duplicate nav bar exists**; nothing to remove here.
- All icons referenced inside the JSX are present in the import list at the top of the file. No missing icon imports were found.
- The mega-menu panel already has: top gradient accent strip, featured image panel (left), column sections with icons, and a footer "See all →" link.
- The fade+slide animation is implemented with Tailwind utility classes (`opacity-0/-translate-y-2/pointer-events-none` → `opacity-100/translate-y-0/pointer-events-auto`).
- The mobile Sheet drawer already iterates `mega.sections.flatMap(s => s.items)` and renders accordion sub-items with a ChevronDown toggle — mobile accordion **works correctly**.
- The active gold `#c8a415` underline span is already present on every desktop nav link.
- **No JSX structural problems found** in Header.tsx. The file ends cleanly with the closing `</>` fragment.
- **No changes required to Header.tsx** — it is correct as-is.

### HomePage.tsx
- **BUG (TASK 2):** Line ~553 in the stats counter bar uses `icon: Globe2` as a value inside an inline array literal. `Globe2` is NOT imported anywhere in the file. The correct icon is `Globe` (which IS imported). This is a runtime error — React will throw on render.
- `activePanel`, `panelRef`, `togglePanel`, `showBackTop`, and the `showBackTop` useEffect are all defined — no duplicates.
- `togglePanel` already calls `panelRef.current?.scrollIntoView(…)` on open — scroll-into-view logic is present.
- The inline panel `<div ref={panelRef}>…<AnimatePresence>…</AnimatePresence></div>` is present directly after the 4 quick-access cards section and is complete with all four sub-panels (services, invest, tourism, news).
- Each sub-panel has: X close button, correct data source (`serviceCards` / inline 4-item array / `heritagePlaces` / `homeNews.slice(0,6)`), and a CTA button.
- `AnimatePresence` + `motion.div` with `height: 0 → 'auto'` are already in place using framer-motion.
- Each quick-access card has: colour top accent bar, icon, title, subtitle (`<p className="text-[0.7rem] text-gray-400 mb-4 pl-11">…`), and 3–4 items listed.
- **Back-to-top button:** The `showBackTop` state and `useEffect` scroll listener exist. However, the **back-to-top button JSX is NOT present** anywhere in the file's return. It must be added.
- `ChevronUp` is not in the lucide-react import list — it must be added so the back-to-top button can use it. All other required icons (`Globe`, `XIcon` aliased as `X`, `TrendingUp`) are already imported.

### globals.css
- `html { scroll-behavior: smooth; }` is **already present** inside the `@layer base` block. No change needed.

---

## Plan

- [ ] 1. Fix `Globe2` → `Globe` in the stats counter bar (HomePage.tsx).
      In the inline array inside the stats counter bar section (around line 553), change `icon: Globe2` to `icon: Globe`. This is the only occurrence of `Globe2` in the file. No other change is needed in this section — `Globe` is already in the import list.
      Files: `src/components/pages/HomePage.tsx`
      Verify: `cd c:\Users\meseretak\Desktop\Website\dessie-city-administration && npx tsc --noEmit` — no TypeScript error referencing `Globe2`. Also run `npm run build` and confirm the stats bar section compiles without error.

- [ ] 2. Add `ChevronUp` to the lucide-react import list (HomePage.tsx).
      In the lucide-react import block at the top of the file, add `ChevronUp` to the existing import list (it is already used in the `showBackTop` state so it must be importable). Confirm `ChevronUp` is in lucide-react — it is a valid export. The existing import line already has `ChevronDown`; add `ChevronUp` alongside it.
      Files: `src/components/pages/HomePage.tsx`
      Verify: `npx tsc --noEmit` — no "Module has no exported member 'ChevronUp'" error.

- [ ] 3. Add the back-to-top button JSX at the end of the `<main>` return (HomePage.tsx).
      Directly before the closing `</main>` tag, insert a fixed-position back-to-top button. The state (`showBackTop`) and the scroll listener that drives it already exist — only the JSX is missing.

      Insert this block:
      ```tsx
      {/* ═══════════════════ BACK TO TOP ═══════════════════ */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-[#0d4a28] text-white shadow-xl flex items-center justify-center hover:bg-[#1a6b3c] hover:scale-110 transition-all duration-200 focus:outline-none"
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
      ```

      `AnimatePresence` and `motion` are already imported from framer-motion. `ChevronUp` will be imported in step 2. `showBackTop` is already declared.
      Files: `src/components/pages/HomePage.tsx`
      Verify: Run the dev server (`npm run dev`) and scroll down past 400px — the gold-green button appears bottom-right; clicking it smoothly scrolls to top. Run `npm run build` and confirm no build errors.

- [ ] 4. Confirm globals.css needs no change (TASK 4 — already done).
      `html { scroll-behavior: smooth; }` is already present inside `@layer base` in globals.css. No edit required.
      Files: none
      Verify: `grep -n "scroll-behavior" src/app/globals.css` — confirms presence (documentation check only; no code change needed).

- [ ] 5. Confirm Header.tsx needs no change (TASK 1 — already correct).
      After full re-read: exactly one `<nav>` inside the sticky wrapper; all icon imports valid; mega-menu panel structure complete with accent strip, featured panel, columns, and footer link; mobile accordion works; gold active underline present. No edits needed.
      Files: none
      Verify: `npm run build` — header compiles without error; no missing icon warnings.

- [ ] 6. Git commit all changed files.
      After steps 1–3 are applied, stage and commit the two changed files.
      ```
      git -C c:\Users\meseretak\Desktop\Website\dessie-city-administration add src/components/pages/HomePage.tsx src/app/globals.css
      git -C c:\Users\meseretak\Desktop\Website\dessie-city-administration commit -m "Complete mega-menu, inline panels, stats bar, back-to-top"
      ```
      (globals.css is included per the task spec even though it has no net change, to match the prescribed commit command exactly.)
      Files: none (git operation only)
      Verify: `git -C c:\Users\meseretak\Desktop\Website\dessie-city-administration log --oneline -1` — shows the commit message "Complete mega-menu, inline panels, stats bar, back-to-top".

---

## Exact edit instructions for the coder

### Edit A — HomePage.tsx: fix Globe2 (Step 1)

Locate the stats counter bar section. Find the inline array:
```tsx
{ value: 254,    suffix: ' km²', label: 'City Area',    icon: Globe2      },
```
Change `Globe2` to `Globe`:
```tsx
{ value: 254,    suffix: ' km²', label: 'City Area',    icon: Globe       },
```
This is the **only** occurrence of `Globe2` in the file. Do not change anything else in this section.

### Edit B — HomePage.tsx: add ChevronUp to imports (Step 2)

Find the lucide-react import block. It currently contains `ChevronDown` but NOT `ChevronUp`. Add `ChevronUp` to the import list. The existing line reads (excerpt):
```tsx
  ChevronDown, ChevronLeft, ChevronRight, Users, Ruler, Landmark,
```
Change to:
```tsx
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Users, Ruler, Landmark,
```

### Edit C — HomePage.tsx: add back-to-top button (Step 3)

Find the very last line of the `return` block — it ends with:
```tsx
      </section>
    </main>
  )
}
```
Insert the `AnimatePresence`/`motion.button` block (shown in step 3 above) between the last `</section>` and `</main>`:
```tsx
      </section>

      {/* ═══════════════════ BACK TO TOP ═══════════════════ */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-[#0d4a28] text-white shadow-xl flex items-center justify-center hover:bg-[#1a6b3c] hover:scale-110 transition-all duration-200 focus:outline-none"
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  )
}
```

---

## What was verified as already-correct (do NOT re-do)

| Item | Status |
|---|---|
| Header: exactly ONE nav bar in the sticky wrapper | ✅ Already correct |
| Header: mobile Sheet accordion sub-items | ✅ Already correct |
| Header: mega-menu fade+slide animation | ✅ Already correct |
| Header: featured image panel (left side) | ✅ Already correct |
| Header: top gradient accent strip | ✅ Already correct |
| Header: footer "See all →" link | ✅ Already correct |
| Header: active gold #c8a415 underline | ✅ Already correct |
| Header: all lucide-react icons imported | ✅ Already correct |
| HomePage: `activePanel` state | ✅ Already defined (no duplicate) |
| HomePage: `panelRef` on panel container | ✅ Already attached |
| HomePage: `togglePanel` with scroll-into-view | ✅ Already present |
| HomePage: `showBackTop` state + useEffect | ✅ Already present |
| HomePage: 4 quick-access cards with accent bar, icon, title, subtitle, items | ✅ Already complete |
| HomePage: AnimatePresence + motion.div height reveal | ✅ Already present |
| HomePage: services panel — 12 serviceCards grid + "View All" button | ✅ Already complete |
| HomePage: invest panel — 4 sector cards with stats | ✅ Already complete |
| HomePage: tourism panel — 6 heritagePlaces cards with images | ✅ Already complete |
| HomePage: news panel — 6 homeNews cards with image/badge/date | ✅ Already complete |
| HomePage: each panel has an X close button | ✅ Already present |
| globals.css: `html { scroll-behavior: smooth; }` | ✅ Already present |
