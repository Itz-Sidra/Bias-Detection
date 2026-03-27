# FairTrust AI - Styling Cheatsheet

Quick reference for maintaining consistent styling across the application.

## Color Reference

### Use These Colors Everywhere

```
Primary Navy Blue:   text-primary-800, bg-primary-800
Primary Light:       bg-primary-50, text-primary-50
Link Blue:           text-primary-blue, text-primary-600
Accent Gold:         bg-accent-500, text-accent-500
Success Green:       bg-green-50, text-green-700
Warning Yellow:      bg-yellow-50, text-yellow-700
Error Red:           bg-red-50, text-red-700
Neutral Border:      border-border, bg-background
```

## Common Patterns

### Primary Button (CTA)
```html
<button class="px-8 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-accent-500 to-accent-600 hover:shadow-xl hover:-translate-y-1 transition-all">
  Call to Action
</button>
```

### Secondary Button
```html
<button class="px-8 py-3 rounded-lg font-bold text-primary-800 border-2 border-primary-800 hover:bg-primary-50 transition-all">
  Secondary
</button>
```

### Card
```html
<div class="bg-white border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
  Content
</div>
```

### Form Input
```html
<input class="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all" />
```

### Section Heading
```html
<h2 class="text-3xl font-bold text-primary-800 mb-6">Section Title</h2>
```

### Feature Box
```html
<div class="p-8 rounded-2xl bg-background border border-border hover:border-accent-500 hover:shadow-lg transition-all">
  <div class="text-5xl mb-4">🎯</div>
  <h3 class="text-xl font-bold text-primary-800 mb-2">Feature Name</h3>
  <p class="text-muted-foreground">Description</p>
</div>
```

### Status Badge
```html
<!-- Success -->
<span class="inline-block px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-semibold">
  Completed
</span>

<!-- Warning -->
<span class="inline-block px-3 py-1 rounded-full bg-yellow-50 text-yellow-700 text-sm font-semibold">
  In Progress
</span>

<!-- Error -->
<span class="inline-block px-3 py-1 rounded-full bg-red-50 text-red-700 text-sm font-semibold">
  Failed
</span>
```

## Typography Hierarchy

```
h1: text-5xl md:text-6xl font-black text-primary-800
h2: text-3xl md:text-4xl font-bold text-primary-800
h3: text-2xl font-bold text-primary-800
h4: text-xl font-bold text-primary-800
body: text-base text-foreground
small: text-sm text-muted-foreground
```

## Spacing Scale

```
xs: 4px (p-1, gap-1)
sm: 8px (p-2, gap-2)
md: 12px (p-3, gap-3)
lg: 16px (p-4, gap-4)
xl: 24px (p-6, gap-6)
2xl: 32px (p-8, gap-8)
3xl: 48px (p-12, gap-12)
```

## Layout Patterns

### Container
```html
<div class="container max-w-1200 mx-auto px-4">
  Content
</div>
```

### Two Column Grid
```html
<div class="grid md:grid-cols-2 gap-8">
  <div>Column 1</div>
  <div>Column 2</div>
</div>
```

### Three Column Grid
```html
<div class="grid md:grid-cols-3 gap-6">
  <div>Col 1</div>
  <div>Col 2</div>
  <div>Col 3</div>
</div>
```

### Flex Center
```html
<div class="flex items-center justify-center">
  Content
</div>
```

### Flex Space Between
```html
<div class="flex items-center justify-between">
  <div>Left</div>
  <div>Right</div>
</div>
```

## Responsive Classes

```
Mobile:    default classes apply
Tablet:    md:class-name (768px+)
Desktop:   lg:class-name (1024px+)
```

Example:
```html
<div class="text-sm md:text-base lg:text-lg">
  Responsive text sizing
</div>
```

## Hover & Focus States

```
Hover shadow:        hover:shadow-lg
Hover lift:          hover:-translate-y-1
Hover color:         hover:text-accent-500
Focus ring:          focus:ring-2 focus:ring-primary-blue
Disabled:            disabled:opacity-50 disabled:cursor-not-allowed
```

## Gradient Backgrounds

### Button Gradient (Accent)
```html
class="bg-gradient-to-r from-accent-500 to-accent-600"
```

### Button Gradient (Primary)
```html
class="bg-gradient-to-r from-primary-800 to-primary-600"
```

### Page Background
```html
class="bg-gradient-to-b from-primary-50 to-background"
```

## Common Mistakes to Avoid

❌ **Don't use arbitrary colors**
```html
<!-- WRONG -->
<button class="bg-[#ff0000] text-[#ffffff]">Button</button>

<!-- CORRECT -->
<button class="bg-accent-500 text-white">Button</button>
```

❌ **Don't use multiple font families**
```html
<!-- WRONG -->
<p class="font-serif">Text</p>

<!-- CORRECT -->
<p class="font-sans">Text</p>
```

❌ **Don't use arbitrary spacing values**
```html
<!-- WRONG -->
<div class="p-[23px] m-[15px]">Content</div>

<!-- CORRECT -->
<div class="p-6 m-4">Content</div>
```

❌ **Don't use custom CSS in components**
```html
<!-- WRONG -->
<style>
  .custom { color: #1A2D4E; }
</style>

<!-- CORRECT -->
<div class="text-primary-800">Content</div>
```

## Dark Mode Support

All components automatically support dark mode through CSS variables. The system uses `prefers-color-scheme` to detect user preference.

If adding new elements, use semantic tokens:
```html
<!-- Good - uses CSS variables -->
<div class="bg-background text-foreground">
  Automatically supports dark mode
</div>

<!-- Bad - hardcoded colors -->
<div class="bg-white text-black">
  Doesn't support dark mode
</div>
```

## Accessibility Essentials

```html
<!-- Add alt text to images -->
<img src="..." alt="Description of image" />

<!-- Use semantic HTML -->
<main>, <header>, <nav>, <footer>, <section>, <article>

<!-- Add ARIA labels -->
<button aria-label="Close menu">×</button>

<!-- Screen reader only text -->
<span class="sr-only">Hidden from sighted users</span>

<!-- Focus states -->
class="focus:outline-none focus:ring-2 focus:ring-primary-blue"
```

## Testing Consistency

Quick checklist before committing:

- [ ] Headings use `text-primary-800`
- [ ] CTA buttons use `bg-gradient-to-r from-accent-500 to-accent-600`
- [ ] Cards use `border border-border rounded-2xl`
- [ ] Spacing follows Tailwind scale (p-4, p-6, p-8, etc.)
- [ ] Links use `text-primary-blue` or `text-primary-600`
- [ ] Form inputs have `focus:ring-2 focus:ring-primary-blue`
- [ ] Status badges use correct colors (green/yellow/red)
- [ ] Text uses correct sizes from hierarchy
- [ ] Responsive classes use `md:` and `lg:` prefixes
- [ ] No hardcoded colors or arbitrary values

## Need to add something?

Before creating a new style:

1. Check if it exists in `tailwind.config.js`
2. Check if a component already has it
3. Use CSS variables for colors
4. Use Tailwind scale for spacing
5. Keep it consistent with existing patterns
6. Update this cheatsheet if creating new pattern

---

**Remember: Consistency over creativity. Follow these patterns!**
