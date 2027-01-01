// ctrl+space and ctrl+shift+space cycle the models below; ctrl+t cycles the effort, as in pi and the TUI.
// Desktop ignores cli.json, and plugins can't read its favourites, so the list lives here.
import plugin from "@opencode/plugin"

// Same order as pi's enabledModels (.chezmoidata/pi.yaml). Models the current server doesn't offer are skipped.
const MODELS = [
  ["claude-agent", "haiku"],
  ["claude-agent", "sonnet"],
  ["claude-agent", "opus"],
  ["claude-agent", "fable"],
  ["openai", "gpt-6-luna"],
  ["openrouter", "deepseek/deepseek-v4.1-flash-1214"],
  ["openrouter", "moonshotai/kimi-k3.1-pro"],
] as const

// Every level a model may offer, in order; undefined is the model's default.
const EFFORTS = [undefined, "none", "minimal", "low", "medium", "high", "xhigh", "max"]

export default plugin.defineWindow((ctx) => {
  const Composer = ctx.GetService("Composer")
  const Models = ctx.GetService("Models")
  const Toast = ctx.GetService("Toast")

  const cycle = (step: 1 | -1) => {
    const catalog = Models.List()
    const models = MODELS.filter(([provider, model]) =>
      catalog.some((entry) => entry.providerId === provider && entry.modelId === model),
    )
    if (models.length === 0) {
      Toast.Error("No models to cycle", "This server offers none of the models in the model-cycle plugin.")
      return
    }
    const current = Composer.Model()
    const index = models.findIndex(([provider, model]) => provider === current?.providerId && model === current.modelId)
    // From a model outside the list, start at its first or last entry.
    const next = index < 0 ? (step === 1 ? 0 : models.length - 1) : (index + step + models.length) % models.length
    const [provider, model] = models[next]!
    Composer.SetModel(provider, model)
    // Keep the effort; a model without that level stays on its default.
    if (current?.variant) Composer.SetVariant(current.variant)
  }

  const cycleEffort = () => {
    const current = Composer.Model()
    const start = Math.max(0, EFFORTS.indexOf(current?.variant || undefined))
    for (let step = 1; step < EFFORTS.length; step++) {
      // SetVariant returns false for a level the model doesn't offer.
      if (Composer.SetVariant(EFFORTS[(start + step) % EFFORTS.length])) return
    }
    Toast.Error("Couldn't change the effort", `${current?.name ?? "No model"} accepted no other effort level.`)
  }

  ctx.AddCommand({
    id: "next",
    title: "Next model",
    group: "Model",
    bind: "ctrl+space",
    editable: true,
    run: () => cycle(1),
  })
  ctx.AddCommand({
    id: "previous",
    title: "Previous model",
    group: "Model",
    bind: "ctrl+shift+space",
    editable: true,
    run: () => cycle(-1),
  })
  ctx.AddCommand({
    id: "effort",
    title: "Next effort level",
    group: "Model",
    bind: "ctrl+t",
    editable: true,
    run: cycleEffort,
  })
})
