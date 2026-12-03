---
name: Rokn
description: An Arabic café interface inspired by a wrapped paper counter.
colors:
  primary: "oklch(0.34468 0.07382 359.292)"
  primary-foreground: "oklch(0.93691 0.03452 78.673)"
  background: "oklch(0.89081 0.02420 63.465)"
  foreground: "oklch(0.28115 0.03825 45.183)"
  secondary: "oklch(0.83723 0.03363 67.341)"
  border: "oklch(0.59728 0.02874 51.963)"
  destructive: "oklch(0.43072 0.12286 15.471)"
typography:
  display:
    fontFamily: "Noto Sans Arabic, Tahoma, sans-serif"
    fontSize: "clamp(2rem, 3.1vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.34
  label:
    fontFamily: "Noto Sans Arabic, Tahoma, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
rounded:
  control: "0.625rem"
spacing:
  phone-form-gap: "1rem"
  desktop-form-gap: "1.25rem"
components:
  primary-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.control}"
    height: "3rem"
---

# Design System: Rokn

## Overview

**Creative North Star: "Counter Wrap"**

The interface borrows its colors and textures from a café counter. Plum ties the
wordmark and primary action together; oatmeal paper gives the form a quiet,
warm surface. Product photography and torn paper belong to the preorder screen.
Tracking screens and the staff queue inherit the typography and palette, not the
photo or the split layout.

## Colors

Use shadcn semantic tokens from `src/app/globals.css`. In the light theme,
plum is `primary`, cream is `primary-foreground`, and ink is `foreground` on the
oatmeal `background`. Use `secondary` for totals and order details, `input`
for input borders, `ring` for focus, and `destructive` with explanatory error text.

## Typography

Use Noto Sans Arabic via `next/font/google`, with Tahoma as fallback. The
preorder heading uses weight 800 and scales within 24–30 px on phones and
32–52 px at the desktop split. Use the shadcn defaults for form labels and
submit text (14 px, weight 500), and 18 px bold for the total. Use Egyptian
Arabic numerals for prices and quantities. Isolate order numbers from
surrounding RTL text.

## Layout

The preorder screen splits into a product panel on the right and a form on the
left at widths of 768 px and above. Below that, use a short product panel above
the form. The shared header derives its height from 12 px of vertical padding at every size. Keep the complete form within easy reach without
scaling its controls with viewport width. Use 48 px controls on phones. At the
split breakpoint, inputs are 52 px and the submit button is at least 56 px.
Quantity buttons keep 48 px targets. Use a single centered reading column for tracking.

## Elevation & Depth

Use the photo's real shadows and paper layers for depth. Controls stay flat,
with tonal fills and fine outlines instead of shadows.

## Shapes

Use the shadcn `rounded-lg` control radius of 10 px on fields, totals, and
primary buttons. Use actual torn-paper artwork for ragged edges rather than
repeating that edge on controls.

## Components

- **Navigation:** Cream wordmark and labels on plum. Underline the current link
  and mark it with `aria-current`.
- **Inputs:** Compose shadcn `FieldGroup`, `Field`, `FieldLabel`, and `FieldError`.
  Use `Input` for the name and `InputGroup` for the editable quantity with plus
  and minus buttons. Keep labels above fields and show validation errors in text.
- **Primary button:** Use a full-width shadcn `Button` with the default variant
  and `lg` size in the preorder form. Keep pointer, keyboard, and disabled
  states distinct.
- **Order details:** Use a rounded oat surface and labeled values. State the
  status in words, not by color alone.

## Do's and Don'ts

- Do keep Arabic labels, prices, and actions as live text.
- Do keep status and validation feedback readable without motion or color.
- Don't reuse the product photo or split composition on tracking screens or the staff queue.
