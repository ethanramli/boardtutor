# Board Tutor backend

- [App and workspace setup](src/main.rs) saves boards and prepares `Documents/boardtutor`.
- [Board tools server](src/board_tools.rs) sends Claude's requests to the [frontend board tools](../src/boardTools.ts).
- [Shell backend](src/terminal.rs) runs the shell for the [terminal pane](../src/Terminal.tsx).
- [Tauri configuration](tauri.conf.json) defines the package. The [Windows installer hook](windows/hooks.nsh) prepares the workspace folders.

See [Build from source](../README.md#build-from-source) for build and test commands.
