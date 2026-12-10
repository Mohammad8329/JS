# CSS Fundamentals & Box Model – Study Notes

## 1. CSS Selectors & Specificity

A CSS rule consists of a **selector** and a **declaration block**:

```css
selector {
    property: value;
}
```

### Common Selectors
- **Universal Selector (`*`)**: Matches all elements on the page.
- **Element Selector (`tag`)**: Matches all elements of a given HTML tag (e.g., `body`, `h1`, `p`).
- **Class Selector (`.classname`)**: Matches elements whose `class` attribute contains the name. Reusable across multiple elements.
- **ID Selector (`#idname`)**: Matches the unique element with that `id`.
- **Grouping Selector (`h1, h2, p`)**: Applies the same declarations to multiple selectors separated by commas.
- **Descendant Selector (`.container p`)**: Matches any `<p>` inside `.container` at any nesting level.
- **Child Selector (`.container > p`)**: Matches only direct children `<p>` of `.container`.

### Specificity
When multiple rules target the same element:
- **ID (`#`) > Class (`.`), Attribute, Pseudo-class > Element (`tag`), Pseudo-element**
- If two rules have equal specificity, the **later** rule in the CSS wins.

---

## 2. CSS Units (`px`, `rem`, `em`, `%`, `vw`, `vh`)

| Unit | Reference | Common Use |
| --- | --- | --- |
| `px` | CSS pixel (fixed) | Borders, padding, specific dimensions |
| `rem` | Root `<html>` font size (default `16px`) | Typography & consistent spacing |
| `em` | Relevant computed font size (compounds in nesting) | Component-relative spacing |
| `%` | Property-dependent (e.g., parent's width) | Flexible container widths |
| `vw` | `1vw` = 1% of viewport width | Viewport-relative sizing/text |
| `vh` | `1vh` = 1% of viewport height | Full-height or tall hero sections (`min-height`) |

---

## 3. The CSS Box Model

Every element rendered as a box has 4 layers from inside out:

1. **Content**: Where text or images appear (`width`, `height`).
2. **Padding**: Space *inside* the border, around the content. Background color extends through padding.
   - Shorthand (clockwise from top):
     - `padding: 10px;` (all 4 sides)
     - `padding: 10px 20px;` (top/bottom, left/right)
     - `padding: 10px 20px 30px 40px;` (top, right, bottom, left)
3. **Border**: Surrounds content and padding (`border: width style color;`, e.g., `border: 2px solid black;`).
   - Common styles: `solid`, `dashed`, `dotted`, `double`, `none`.
4. **Margin**: Space *outside* the border, separating neighboring elements. Background color does **not** paint the margin area.
   - `margin: 0 auto;` centers a fixed-width block element horizontally.

---

## 4. `box-sizing` (`content-box` vs `border-box`)

Controls how the browser calculates an element's declared `width` and `height`.

- **`content-box` (Default)**:
  - Declared `width` applies **only** to the content area.
  - `Total width = Content width + Left/Right padding + Left/Right border`
- **`border-box`**:
  - Declared `width` **includes** content, padding, and border.
  - Margins are **never** included in declared `width` or `height`.

### Global Reset Pattern
```css
*,
*::before,
*::after {
    box-sizing: border-box;
}
```

---

## 5. Display Properties (`block`, `inline`, `inline-block`)

| Feature | `block` | `inline` | `inline-block` |
| --- | --- | --- | --- |
| Starts on a new line? | Yes | No | No |
| Respects `width` & `height`? | Yes | No (for ordinary inline boxes) | Yes |
| Appears beside other elements? | No (normally) | Yes | Yes |
| Common examples | `div`, `p`, `h1`, `section` | `span`, `a`, `strong` | Nav links, buttons, badges |

- `display: none` hides an element and removes its layout space.
- `visibility: hidden` hides an element visually while keeping its layout space.

---

## 6. CSS Variables (Custom Properties)

Store and reuse values across a stylesheet to avoid repetition.

- **Declare** inside `:root` (global scope) using `--`:
  ```css
  :root {
      --primary-color: #2563eb;
      --secondary-color: #1e40af;
      --bg-color: #f4f6f8;
      --text-color: #222222;
  }
  ```
- **Use** with `var()`:
  ```css
  body {
      background-color: var(--bg-color);
      color: var(--text-color);
  }
  ```
- **Fallback value**: `var(--text-color, black)` uses `black` if `--text-color` is missing or invalid.
- **Overriding**: Variables can be redefined in a smaller scope (e.g., inside a specific class).
