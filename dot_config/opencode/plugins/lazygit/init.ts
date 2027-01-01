// `/lazygit` or cmd+shift+g toggles lazygit in the side panel, in the session's directory.
// Quitting lazygit closes its tab, and closing the tab ends lazygit.
//
// It runs in a tab of the built-in terminal plugin rather than a panel of our own. As of 2.7.0 the app redraws
// and sends keys only to `terminal:<id>` tabs, so a terminal in another plugin's panel stays blank and dead.
// `PtySession.Exited` and `TitleChanged` are in the types but missing at runtime: don't use them.
import plugin from "@opencode/plugin"

// The app's server doesn't start from a login shell, so Homebrew, mise and XDG_CONFIG_HOME may be missing.
// Resolved on the server, so it also works for sessions on the Linux boxes.
const LAUNCH = [
  'export PATH="$PATH:/opt/homebrew/bin:$HOME/.local/bin:$HOME/.local/share/mise/shims"',
  'export XDG_CONFIG_HOME="${XDG_CONFIG_HOME:-$HOME/.config}"',
  // The tab closes as its program exits, which would hide the reason.
  'command -v lazygit >/dev/null || { echo "lazygit is not installed on this server. Press Enter to close."; read -r _; exit 127; }',
  "exec lazygit",
].join("; ")

const TERMINAL_PANEL = "terminal:main"
// Wider than any window: the app clamps it to leave the conversation its minimum width.
const WIDEST = 100_000

export default plugin.defineWindow((ctx) => {
  const Layout = ctx.GetService("Layout")
  const Terminal = ctx.GetService("Terminal")
  const Sessions = ctx.GetService("Sessions")
  const Server = ctx.GetService("Server")
  const Commands = ctx.GetService("Commands")
  const Toast = ctx.GetService("Toast")
  // Sessions whose toggle is under way, so a second press can't start a second lazygit.
  const busy = new Set<string>()
  // By terminal id, for a lazygit that opened the side region: the session and the tabs it had then.
  const openedRegion = new Map<string, { sessionId: string; tabs: string[] }>()

  // Terminal ids of the lazygits opened here, and the side region's width before the first one widened it.
  const open = new Set<string>()
  let widthBefore: number | undefined

  const widen = (id: string) => {
    open.add(id)
    widthBefore ??= Layout.SideWidth()
    Layout.ResizeSide(WIDEST)
  }

  const restoreWidth = (id: string) => {
    if (!open.delete(id) || open.size > 0 || widthBefore === undefined) return
    Layout.ResizeSide(widthBefore)
    widthBefore = undefined
  }

  /** The id of the session's running lazygit. Asked of the server, so one from before a restart is found too. */
  const findRunning = async (sessionId: string): Promise<string | undefined> => {
    const res = await Server.RequestAsync("GET", `/api/experimental/session/${sessionId}/terminal`)
    if (!res.ok) throw new Error(`the server answered ${res.status}`)
    const terminals: { id: string; status: string; args?: string[] }[] = res.json?.data ?? []
    return terminals.find((t) => t.status === "running" && t.args?.[1] === LAUNCH)?.id
  }

  const toggle = async (sessionId: string, directory: string) => {
    if (busy.has(sessionId)) return
    busy.add(sessionId)
    try {
      const running = await findRunning(sessionId)
      // Create, Attach and ClosePanel act on the session the window shows, which may have changed meanwhile.
      if (Sessions.Routed()?.id !== sessionId) return
      if (running && Layout.PanelState(`terminal:${running}`, sessionId) === "visible") {
        Layout.ClosePanel(TERMINAL_PANEL, { instance: running })
        return
      }
      const pty = running
        ? Terminal.Attach(running)
        : Terminal.Create({ directory, title: "lazygit", command: "/bin/sh", args: ["-c", LAUNCH] })
      if (!pty) return
      // The app drops a tab opened before it lists the terminal: a moment after Create, or, for one from before a
      // restart, once it loads the session's terminals, which Select makes it do.
      if (running) Terminal.Select(sessionId, pty.Id, false)
      for (let tries = 0; !pty.Running() && tries < 40; tries++) await task.wait(0.05)
      if (Sessions.Routed()?.id !== sessionId) return
      if (!Layout.RegionOpen(sessionId)) openedRegion.set(pty.Id, { sessionId, tabs: Layout.StoredPanels(sessionId) })
      // `pane` overrides Settings > Terminal for this tab.
      Layout.OpenPanel(TERMINAL_PANEL, { sessionId, instance: pty.Id, pane: "side" })
      widen(pty.Id)
      Terminal.Select(sessionId, pty.Id, true)
    } catch (error) {
      Toast.Error("Couldn't open lazygit", error instanceof Error ? error.message : String(error))
    } finally {
      busy.delete(sessionId)
    }
  }

  // The app drops the tab of a terminal that ended, but leaves the side region open and empty.
  Server.OnEvent<{ ptyID?: string }>("persistent-pty.removed").Connect(async (event) => {
    const id = event.data?.ptyID ?? ""
    restoreWidth(id)
    const opened = openedRegion.get(id)
    if (!opened) return
    openedRegion.delete(id)
    await task.wait(0.1)
    const { sessionId, tabs } = opened
    if (Sessions.Routed()?.id !== sessionId || !Layout.RegionOpen(sessionId)) return
    // Something else was opened beside lazygit meanwhile.
    if (Layout.StoredPanels(sessionId).some((key) => key !== `terminal:${id}` && !tabs.includes(key))) return
    Commands.Run("side")
  })

  ctx.AddCommand({
    id: "open",
    title: "Toggle lazygit",
    group: "Git",
    bind: "mod+shift+g",
    editable: true,
    requiresSession: true,
    slash: { name: "lazygit" },
    run: () => {
      const session = Sessions.Routed()
      if (!session) return false
      void toggle(session.id, session.directory)
    },
  })
})
