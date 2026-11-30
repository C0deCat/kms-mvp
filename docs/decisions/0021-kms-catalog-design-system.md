# 0021. Build the KMS Catalog Design System from the Round 2 Artboards

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The user confirmed style A in [ADR 0015](0015-confirm-style-a.md), and the home fixes from the critique are in [ADR 0020](0020-home-edit-mode-and-widget-states.md). The plan's next step was to create the design system artifact, install it on the canvas, and rebuild the home with its components. Without it, every artboard repeats its colors and controls in inline markup.

## Decision

- The design system is the [KMS Catalog artifact](https://claude.ai/artifact/9AEpfJdN1f33r4953XmyTJ), made from the Claude Design System type. Its namespace is `Kms`.
- Its tokens are the exact values of the round 2 artboards in one light theme. No dark theme exists yet, because none was designed.
- One addition: `focus-inverse` (amber #FFB400) is the focus ring on navy surfaces, because the source ring #0077B6 reaches only 2.87:1 on the Oxford Navy sidebar.
- Its components are the controls and data blocks the round 2 screens use: 30 React components in one bundle, each with guidelines and a live preview. Screens and layout stay artboard markup.
- The source lives in `design/system/project/`, and the copy installed on the canvas lives in `design/canvas/project/ds/kms/`, as [ADR 0012](0012-canvas-source-in-repository.md) does for the canvas.
- The home is rebuilt from the components on a new canvas page, `kms-catalog`. The round 2 page stays for comparison.

## Consequences

- The [design system guide](../design-system/kms-catalog.md) describes the tokens, components, and how to update and reinstall the system.
- New screens mount `Kms` components instead of copying markup. Edit mode, the account menu, the reset dialog, and the widget states are still round 2 markup and move to components next.
