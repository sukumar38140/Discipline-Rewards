# Design Guidelines: Reward-Based Discipline Tracking Application

## Design Approach
**Hybrid Approach**: Drawing inspiration from gamified productivity apps (Duolingo, Habitica, Notion) with Material Design system foundations for consistent component behavior. Focus on motivational visual language that makes progress tracking feel rewarding and achievement-oriented.

## Core Design Principles
- **Positive Reinforcement**: Visual design celebrates progress and achievements
- **Clear Hierarchy**: Points and progress always immediately visible
- **Gamified Professionalism**: Engaging without being childish or overwhelming
- **Data Clarity**: Behavior logs and stats are scannable and actionable

## Color Palette

### Light Mode
- **Primary**: 142 71% 45% (Green - achievement/growth)
- **Secondary**: 217 91% 60% (Blue - trust/stability)
- **Success**: 142 76% 36% (Darker green for positive actions)
- **Warning**: 45 93% 47% (Amber for alerts)
- **Destructive**: 0 84% 60% (Red for negative behaviors)
- **Background**: 0 0% 98%
- **Surface**: 0 0% 100%
- **Text**: 220 13% 18%

### Dark Mode
- **Primary**: 142 71% 55%
- **Secondary**: 217 91% 70%
- **Success**: 142 76% 46%
- **Warning**: 45 93% 57%
- **Destructive**: 0 84% 70%
- **Background**: 222 47% 11%
- **Surface**: 217 33% 17%
- **Text**: 210 40% 98%

## Typography
- **Primary Font**: Inter (Google Fonts) - headings and UI
- **Secondary Font**: JetBrains Mono (Google Fonts) - point values and numerical data
- **Heading Scale**: text-4xl (hero stats), text-2xl (section headers), text-xl (card titles)
- **Body Text**: text-base (standard), text-sm (metadata)
- **Weights**: font-semibold (headings), font-medium (labels), font-normal (body)

## Layout System
**Spacing Primitives**: Tailwind units of 3, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Card gaps: gap-4
- Page margins: p-8 to p-12

## Component Library

### Dashboard Layout
- **Header**: Fixed navigation with current points balance (large, prominent display with animated counter)
- **Stats Overview**: 3-column grid (total points, streak count, level/rank) with icon badges
- **Quick Actions**: Prominent floating action buttons for "Add Reward" and "Log Behavior"
- **Recent Activity Feed**: Timeline-style list with point changes, timestamps, color-coded by type

### Behavior Tracking Components
- **Behavior Cards**: Hover-lift effect, icon + title + point value, color-coded borders (green positive, red negative)
- **Point Display**: Large numerical values with +/- indicators, animated on change
- **Progress Bars**: Gradient-filled with percentage labels, rounded ends
- **Achievement Badges**: Circular icons with glow effects for milestones

### Forms & Interactions
- **Add Behavior Modal**: Center overlay with backdrop blur, category selector with icons
- **Point Input**: Large touch-friendly number input with +/- steppers
- **Template Selector**: Grid of predefined behaviors with quick-tap selection
- **Date Picker**: Calendar widget for historical entries

### Data Visualization
- **Points History Chart**: Line graph with gradient fill showing weekly/monthly trends
- **Behavior Breakdown**: Donut chart showing distribution of behavior types
- **Streak Calendar**: Heat-map style grid showing activity consistency

### Navigation
- **Top Bar**: Logo, points balance (prominent), user profile, theme toggle
- **Side Navigation**: Dashboard, Behaviors, History, Achievements, Settings (collapsible on mobile)

## Visual Enhancements
- **Micro-animations**: Subtle scale on button hover, slide-in for modals, pulse for point changes
- **Elevation**: Use shadow-md for cards, shadow-lg for modals, shadow-xl for floating elements
- **Rounded Corners**: rounded-lg for cards, rounded-full for badges/avatars, rounded-xl for modals
- **Icons**: Heroicons (outline for navigation, solid for status indicators)

## Images
**Dashboard Hero Section**: 
- Feature a large hero banner (h-64 or h-80) with an abstract motivational illustration or trophy/achievement imagery
- Overlay current level/rank and total lifetime points
- Use gradient overlay (from primary to secondary color with 70% opacity) for text readability
- Image should convey success and progress (examples: climbing stairs, reaching summit, growth chart ascending)

**Empty States**:
- Friendly illustrations when no behaviors logged yet
- Encouraging messages with call-to-action buttons

## Responsive Behavior
- Desktop (lg+): 3-column stats grid, side navigation visible, dashboard with dual panels
- Tablet (md): 2-column stats, collapsible navigation, stacked chart views
- Mobile: Single column, bottom navigation bar, full-width cards, swipe gestures for timeline

## Accessibility
- High contrast ratios (4.5:1 minimum for text)
- Focus indicators on all interactive elements (ring-2 ring-primary)
- Screen reader labels for point values and icons
- Keyboard navigation support throughout
- Reduced motion preference respected (prefers-reduced-motion)