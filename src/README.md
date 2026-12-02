# Board Tutor frontend

- [App](main.tsx) wires together the board and saving. [Board data](board.ts) reads and serializes scenes.
- [Boards menu](Boards.tsx) uses [path helpers](tree.ts) covered by [board-path tests](tree.test.ts).
- [Board tools](boardTools.ts) handle Claude's look, draw and erase requests from the [Rust server](../src-tauri/src/board_tools.rs).
- [Terminal pane](Terminal.tsx) connects to the [Rust shell backend](../src-tauri/src/terminal.rs).

See [Build from source](../README.md#build-from-source) to run the app and tests.
