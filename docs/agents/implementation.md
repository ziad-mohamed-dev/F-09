# Preorder implementation

Use the approved scope in GitHub issue #1. Implement one ticket per fresh session in the same workspace. Start with #2, then work #3 and #4 separately, then #5. Finish each ticket with focused verification and review before starting the next.

Keep Next.js routes thin. Put shared order behavior in one module under `src/features/orders/`. Its interface lets screens place an order, read and subscribe to orders, and advance an order. Keep validation, transitions, browser persistence, and cross-tab updates behind that interface. Keep screen-specific UI near its route. Do not introduce abstractions for hypothetical adapters.

Use the browser UI as the agreed test seam. Start with one failing behavior check, implement the smallest slice, and verify it passes before moving on. Do not install or initialize dependencies or a test runner without explicit approval. Report manual browser checks as manual, not as an automated test suite.

Before editing the order screen, read its Impeccable surface brief. Work in the same workspace so the local design references remain available. Track and staff layouts should inherit the visual system from the finished order screen and `DESIGN.md`; choose their layouts without rerolling the shared direction.
