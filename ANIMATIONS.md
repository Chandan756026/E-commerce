# Framer Motion Animations Implementation

This document outlines the comprehensive Framer Motion animation system implemented across the shopping website.

## 🎯 Overview

We've implemented a complete animation system using Framer Motion that includes:

- Page transitions
- Component entrance animations
- Hover effects
- Loading animations
- Scroll-triggered animations
- Stagger animations for lists

## 📁 Animation Components

### 1. `AnimationWrapper.tsx`

A versatile wrapper component that provides common entrance animations:

```tsx
<AnimationWrapper animation="fadeIn" duration={0.6} delay={0.2}>
  <YourComponent />
</AnimationWrapper>
```

**Available animations:**

- `fadeIn` - Opacity transition
- `slideUp` - Slide from bottom
- `slideDown` - Slide from top
- `slideLeft` - Slide from right
- `slideRight` - Slide from left
- `scale` - Scale up from small
- `bounce` - Spring bounce effect
- `stagger` - Staggered children animation

### 2. `PageTransition.tsx`

Handles smooth page transitions:

```tsx
<PageTransition>
  <YourPageContent />
</PageTransition>
```

### 3. `HoverAnimation.tsx`

Provides various hover effects:

```tsx
<HoverAnimation hoverEffect="lift" scale={1.05}>
  <Card />
</HoverAnimation>
```

**Available hover effects:**

- `scale` - Scale on hover
- `lift` - Lift up on hover
- `tilt` - 3D tilt effect
- `glow` - Glow shadow effect
- `bounce` - Bouncy scale effect

### 4. `StaggerAnimation.tsx`

Creates staggered animations for lists:

```tsx
<StaggerAnimation staggerDelay={0.1}>
  {items.map((item) => (
    <Item key={item.id} />
  ))}
</StaggerAnimation>
```

### 5. `ScrollAnimation.tsx`

Triggers animations when elements come into view:

```tsx
<ScrollAnimation animation="slideUp" threshold={0.2}>
  <Component />
</ScrollAnimation>
```

## 🎨 Implementation Examples

### Product Cards

Product cards now feature:

- Entrance animation with stagger effect
- Hover lift animation
- Smooth scale transitions
- Animated buttons and interactions

```tsx
// In ProductCard.tsx
<HoverAnimation hoverEffect="lift">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.02 }}
  >
    {/* Card content */}
  </motion.div>
</HoverAnimation>
```

### Hero Section

Enhanced with:

- Smooth slide transitions
- Animated navigation buttons
- Indicator animations
- Background image transitions

### Order Management

MyOrders component features:

- Page transition on load
- Staggered order card animations
- Status badge pulse animations
- Button hover effects

### Navigation

Header includes:

- Scroll-triggered background changes
- Smooth dropdown animations
- Button hover effects

## 🔧 Animation Configuration

All animation variants are centralized in `animationConfig.ts` for:

- Consistency across components
- Easy maintenance
- Reusability
- Performance optimization

```tsx
import { fadeInVariants, slideUpVariants } from "./animations/animationConfig";

<motion.div variants={fadeInVariants} initial="hidden" animate="visible">
  <Content />
</motion.div>;
```

## 📱 Performance Considerations

### Optimizations Applied:

1. **Passive scroll listeners** for better performance
2. **Will-change CSS properties** for GPU acceleration
3. **Reduced motion respect** for accessibility
4. **Conditional animations** based on device capabilities
5. **Stagger limits** to prevent overwhelming on large lists

### Best Practices:

- Use `transform` and `opacity` properties for smooth animations
- Implement `whileInView` for scroll animations to save resources
- Add `layoutId` for shared element transitions
- Use `AnimatePresence` for exit animations

## 🎛️ Customization

### Easy Customization Points:

1. **Duration**: Adjust `duration` prop for speed
2. **Easing**: Modify `ease` values in config
3. **Delays**: Fine-tune `delay` and `staggerChildren`
4. **Effects**: Create new variants in config file

### Adding New Animations:

1. Add variant to `animationConfig.ts`
2. Import in component
3. Apply with motion component
4. Test across devices

## 🚀 Usage Guidelines

### When to Use Different Animations:

**Page Transitions**:

- Use for route changes
- Keep subtle and fast (300-500ms)

**Entrance Animations**:

- Use for initial content load
- Stagger for lists and grids
- Delay for hierarchy

**Hover Effects**:

- Use for interactive elements
- Keep lightweight
- Provide immediate feedback

**Loading Animations**:

- Use for async operations
- Keep simple and looping
- Indicate progress when possible

## 🔄 Future Enhancements

Potential additions:

1. **Gesture animations** for mobile interactions
2. **Path animations** for icons and illustrations
3. **Parallax scrolling** effects
4. **Morphing transitions** between states
5. **Physics-based animations** for more natural feel

## 🛠️ Dependencies

```json
{
  "framer-motion": "^10.x.x"
}
```

## 📋 Checklist for New Components

When adding animations to new components:

- [ ] Wrap with appropriate animation component
- [ ] Add entrance animation
- [ ] Implement hover effects for interactive elements
- [ ] Test on mobile devices
- [ ] Verify accessibility (reduced motion)
- [ ] Check performance impact
- [ ] Update this documentation

---

The animation system provides a consistent, performant, and delightful user experience across the entire shopping website while maintaining ease of use and customization for developers.
