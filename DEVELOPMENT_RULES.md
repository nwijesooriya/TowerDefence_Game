# Medieval Castle Defence — Development Rules

These rules are permanent and must be followed throughout every phase of development:

1. Use **Phaser 4.2.1** only. Do not silently downgrade to Phaser 3.
2. Use **JavaScript** and **ES modules**.
3. Use **Vite** and **npm**.
4. Verify Phaser APIs against the installed Phaser 4 documentation or package before using unfamiliar methods. Do not blindly copy outdated Phaser 3 examples.
5. Keep unit statistics, combat calculations, level configuration, and wave configuration separate from rendering code.
6. Use reusable classes and functions instead of duplicating troop logic.
7. Keep the project modular but avoid unnecessary architectural complexity.
8. Never replace working features just to implement a new feature.
9. Never introduce buttons, sliders, or other controls that do not work.
10. Do not introduce unnecessary frameworks, libraries, or dependencies.
11. Do not create 3D graphics or 3D physics.
12. Do not implement all five levels before the core combat and deployment systems work.
13. Do not introduce tower-building, currencies, shops, multiplayer, login systems, databases, or unnecessary features.
14. Use simple and replaceable visual assets initially.
15. Preserve existing functionality when modifying files.
16. Test every implementation phase in the browser.
17. Fix errors before proceeding to the next phase.
18. Do not claim that a feature or test works unless it has actually been verified.
19. Update `IMPLEMENTATION_LOG.md` after every completed phase.
20. Do not begin a subsequent phase automatically.
