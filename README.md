# dsh-brag

A DeepSeek Harness (DSH) plugin that exposes the `/brag` and `/brag-slim` skills from
[latent-spaces/brag](https://github.com/latent-spaces/brag) inside DSH.

- **`/brag`**: turns a project's website code into a short, polished launch video (HyperFrames).
- **`/brag-slim`**: the lighter version that builds a single-file video from a project directory or URL.

The plugin doesn't contain the skills itself. It registers the `brag/` and `brag-slim/` skill folders of a
local clone of the brag repo with DSH's skill provider.

## Install

1. Clone the skills repo somewhere on your machine:
   ```
   git clone https://github.com/latent-spaces/brag
   ```
2. Edit `cordis.patch.yml` and point `skillDir` at the clone's `skills` folder, for example:
   ```yaml
   skillDir: C:/path/to/brag/skills
   ```
3. Add this plugin to your DSH profile (copy the folder into the profile's `node_modules`, or
   reference it the same way as other local bundles).
4. Restart DSH Desktop. `/brag` and `/brag-slim` appear as skills.

`skillDir` is required; the plugin throws on startup if it's empty.

## Files

| File | Purpose |
| --- | --- |
| `lib/index.js` | Registers the skill provider with DSH (`inject: ["skills"]`) |
| `cordis.patch.yml` | Bundle patch that mounts the plugin and sets `skillDir` |
| `package.json` | Package metadata; peer-depends on `@deepseek-ai/cordis` and `dsh-skill-filesystem` |

## Notes

- The skills come from the upstream brag repo, so update that clone to get new skill versions.
- Current version: 0.6.0.
