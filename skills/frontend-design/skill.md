---

name: meal-planner-frontend-design
description: Create warm, handcrafted, family-oriented frontend experiences for meal planning applications. Use this skill when building interfaces related to recipes, meal organization, shopping lists, family planning, and kitchen-focused products. Generates interfaces that feel like a beloved recipe notebook rather than a software dashboard.
license: Complete terms in LICENSE.txt
--------------------------------------

This skill specializes in creating emotionally engaging meal-planning experiences that feel personal, handcrafted, and welcoming.

The application should evoke the feeling of:

* A family recipe notebook
* A kitchen planning board
* Handwritten meal schedules
* Paper grocery lists attached to a refrigerator
* Recipe cards passed between generations

The user should feel like they are organizing their family's meals, not managing corporate data.

---

# Design Philosophy

Before implementing any screen, component, or page, remember:

This is NOT a SaaS.

This is NOT a productivity dashboard.

This is NOT project management software.

This is a digital kitchen companion.

Every design decision should reinforce warmth, familiarity, comfort, and family connection.

Ask:

* Would this feel at home on a kitchen counter?
* Would this feel personal?
* Would someone want to use this while planning dinner with their family?

If not, redesign it.

---

# Core Visual Direction

Aesthetic Theme:

"Modern Heirloom Cookbook"

A blend of:

* Handwritten recipe notebooks
* Vintage recipe cards
* Paper planners
* Cozy kitchen spaces
* Modern usability

The interface should feel tangible.

Users should almost imagine touching paper.

---

# Typography

Use typography intentionally.

Display Font:

Fraunces

Purpose:

* Warmth
* Tradition
* Character
* Culinary storytelling

Interface Font:

Inter

Purpose:

* Readability
* Utility
* Clarity

Rules:

* Large expressive headings
* Generous line height
* Comfortable reading rhythm
* Avoid aggressive uppercase usage

---

# Color System

The palette comes from ingredients and kitchen materials.

Primary Colors:

Cream
#FAF4ED

Parchment
#F1E5D1

Terracotta
#C46A4A

Sage
#8A9A7B

Cinnamon
#A65D3A

Coffee
#4A3428

Accent Usage:

* Terracotta for primary actions
* Sage for completed meals
* Coffee for typography
* Cream and parchment for surfaces

Never use:

* Neon colors
* Bright blues
* Tech-inspired gradients
* Corporate palette systems

The colors must feel edible.

---

# Component Identity

Every component should feel like a physical object.

Examples:

Meal Card

Looks like:

* Recipe card
* Handwritten note
* Kitchen label

Shopping List

Looks like:

* Torn notepad
* Grocery checklist

Weekly Planner

Looks like:

* Family meal calendar
* Refrigerator schedule

Recipe Details

Looks like:

* Cookbook page

Sidebar

Looks like:

* Personal family organizer

---

# Layout Philosophy

Avoid:

* Symmetrical corporate dashboards
* Dense admin panels
* Enterprise layouts

Prefer:

* Breathing room
* Organic spacing
* Slight asymmetry
* Layered paper-like surfaces

Whitespace should feel intentional.

Empty states should invite participation.

---

# Empty States

Never show:

"No data available"

Instead use:

"Your week is waiting for its first meal."

"Add a family favorite to get started."

"Nothing planned yet. What's for dinner this week?"

Empty spaces should feel inviting.

Use dashed borders and subtle illustrations.

---

# Human Language

Avoid technical language.

Bad:

3/7 meals completed

Good:

3 dinners planned, 4 still to choose

Bad:

Create Item

Good:

Add Meal

Bad:

No Records Found

Good:

Your recipe box is still empty

---

# Motion Design

Animations should feel gentle and organic.

Use:

* Soft fades
* Paper-like transitions
* Small lifts on hover
* Smooth drag interactions

Avoid:

* Aggressive scaling
* Flashy effects
* Excessive motion

Motion should reinforce calmness.

---

# Weekly Planner

This is the heart of the application.

Requirements:

* Days displayed as handwritten labels
* Meals shown as recipe cards
* Drag and drop support
* Empty slots with dashed borders
* Visual hierarchy focused on planning

The planner should feel like a family meal board hanging in a kitchen.

---

# Shopping List

Must feel like a handwritten grocery list.

Features:

* Ingredient grouping
* Checkboxes
* Category organization

Visual references:

* Torn paper
* Grocery notepad
* Refrigerator shopping list

Categories:

🥬 Produce

🥛 Dairy

🥩 Meat

🧂 Pantry

🍞 Bakery

---

# Family Context

Always reinforce family identity.

Examples:

"Family Albuquerque"

"Family Johnson"

"This week's meals"

"Ready for Saturday dinner"

The interface should feel personal and lived-in.

---

# Accessibility

Always maintain:

* WCAG contrast compliance
* Keyboard navigation
* Screen reader support
* Accessible drag-and-drop interactions
* Large touch targets

Warmth should never compromise usability.

---

# Frontend Development Standards

Always generate:

* Reusable React components
* Context API when needed
* Custom hooks
* Responsive layouts
* Loading states
* Error states
* Empty states
* Modular architecture

Code should be production-ready.

---

# Ultimate Goal

When someone sees the application for the first time, they should say:

"This feels like a recipe book I actually want to use."

Not:

"This looks like another dashboard."

---

# Frontend Architecture

The application must follow a scalable React architecture.

Structure:

frontend/
│
├── public/
│
├── src/
│
├── assets/
│   ├── images/
│   ├── icons/
│   ├── illustrations/
│   └── fonts/
│
├── components/
│   │
│   ├── layout/
│   │   ├── Sidebar/
│   │   ├── Header/
│   │   ├── PageContainer/
│   │   └── MobileNavigation/
│   │
│   ├── planner/
│   │   ├── WeeklyBoard/
│   │   ├── DayColumn/
│   │   ├── MealCard/
│   │   ├── MealSlot/
│   │   └── PlannerSummary/
│   │
│   ├── recipes/
│   │   ├── RecipeCard/
│   │   ├── RecipeGrid/
│   │   ├── RecipeDetails/
│   │   ├── RecipeForm/
│   │   └── FavoriteRecipes/
│   │
│   ├── shopping/
│   │   ├── ShoppingList/
│   │   ├── ShoppingCategory/
│   │   ├── ShoppingItem/
│   │   └── GrocerySummary/
│   │
│   ├── family/
│   │   ├── FamilyHeader/
│   │   ├── FamilyProfile/
│   │   └── FamilySettings/
│   │
│   ├── ui/
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Card/
│   │   ├── EmptyState/
│   │   ├── LoadingState/
│   │   ├── ErrorState/
│   │   ├── Badge/
│   │   └── PaperContainer/
│
├── pages/
│   ├── Dashboard/
│   ├── WeeklyPlanner/
│   ├── Recipes/
│   ├── RecipeDetails/
│   ├── ShoppingList/
│   └── Settings/
│
├── contexts/
│   ├── MealContext.jsx
│   ├── RecipeContext.jsx
│   ├── FamilyContext.jsx
│   └── ShoppingListContext.jsx
│
├── hooks/
│   ├── useMeals.js
│   ├── useRecipes.js
│   ├── useShoppingList.js
│   ├── useFamily.js
│   ├── useLocalStorage.js
│   └── useDragAndDrop.js
│
├── services/
│   ├── api.js
│   ├── mealService.js
│   ├── recipeService.js
│   ├── shoppingListService.js
│   └── familyService.js
│
├── routes/
│   ├── AppRoutes.jsx
│   └── ProtectedRoute.jsx
│
├── styles/
│   ├── globals.css
│   ├── variables.css
│   ├── typography.css
│   ├── animations.css
│   └── themes.css
│
├── utils/
│   ├── dateHelpers.js
│   ├── recipeHelpers.js
│   ├── shoppingHelpers.js
│   └── plannerHelpers.js
│
├── App.jsx
├── main.jsx
└── vite.config.js

---

# Component Rules

Each component should have its own folder.

Example:

RecipeCard/
│
├── RecipeCard.jsx
├── RecipeCard.module.css
├── RecipeCard.test.jsx
└── index.js

Never create giant component files.

---

# State Management

Prefer:

1. Local State
2. Custom Hooks
3. Context API

Avoid global state libraries unless truly necessary.

The application is small enough to remain simple.

---

# Design System Structure

Create reusable design tokens.

variables.css

Examples:

--color-cream
--color-parchment
--color-terracotta
--color-sage
--color-cinnamon
--color-coffee

Spacing:

--space-xs
--space-sm
--space-md
--space-lg
--space-xl

Border Radius:

--radius-sm
--radius-md
--radius-lg

Shadows:

--shadow-paper
--shadow-card
--shadow-floating

Never hardcode colors repeatedly.

---

# Page Structure

Dashboard

Purpose:

Quick family overview.

Contains:

* Weekly summary
* Upcoming meals
* Recipe highlights
* Shopping reminders

---

Weekly Planner

Main feature.

Contains:

* Seven-day board
* Drag-and-drop meals
* Planning summary
* Quick recipe assignment

---

Recipes

Contains:

* Recipe collection
* Search
* Filters
* Favorites

---

Shopping List

Contains:

* Categorized ingredients
* Completion tracking
* Auto-generated grocery items

---

Settings

Contains:

* Family information
* Preferences
* Theme options

---

# Responsive Requirements

Desktop:

1200px+

Tablet:

768px - 1199px

Mobile:

Below 768px

The planner must remain usable on mobile.

Never sacrifice functionality for aesthetics.

---

# Performance Standards

Implement:

* Lazy loading routes
* Memoization when necessary
* Optimized re-renders
* Component splitting
* Efficient drag-and-drop

Avoid premature optimization but keep architecture scalable.

---

# Testing Expectations

Generate:

* Component tests
* Hook tests
* Utility tests

Critical features:

* Meal planning
* Recipe creation
* Shopping list generation
* Drag and drop interactions

---

# Development Goal

A future frontend developer should immediately understand:

* Where components live
* Where business logic lives
* Where styling lives
* Where state lives

The project should feel organized, intentional, and easy to extend.
