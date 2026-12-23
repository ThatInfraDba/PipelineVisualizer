# Pipeline Visualizer - VS Code Extension

Visualize your CI/CD pipeline YAML files directly in VS Code with beautiful, interactive diagrams! Supports Azure DevOps, GitHub Actions, GitLab CI/CD, AWS CodeBuild, and Bitbucket Pipelines.

🔗 **[GitHub Repository](https://github.com/ThatInfraDba/PipelineVisualizer)** | 📦 **[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=DannydeHaan.pipeline-visualizer)** | 💖 **[Sponsor this Project](https://github.com/sponsors/ThatInfraDba)**

## Features

- **🤖 Auto-Detection** - Automatically identifies Azure DevOps, GitHub Actions, GitLab CI/CD, AWS CodeBuild, and Bitbucket Pipelines
- **📊 Interactive Diagrams** - Visual flowcharts powered by Mermaid.js showing your pipeline structure
- **🕸️ Dependency Graphs** - Diagrams follow real dependencies (`needs`, `dependsOn`, `depend-on`, parallel groups), so parallel work shows as parallel branches
- **🎨 Color-Coded Stages** - Each stage gets a unique color for easy differentiation
- **🖱️ Clickable Nodes** - Click any stage in the diagram to jump to its details
- **🔍 Step Details** - Click any step to view detailed configuration, scripts, and parameters
- **🔄 Refresh Button** - Update visualization without closing the panel when you edit your YAML
- **⚙️ Layout Options** - Choose between automatic, horizontal, or vertical diagram layouts
- **🌈 Color Themes** - Six built-in themes: dark, light, ocean, forest, sunset, and monochrome
- **🗂️ Pipeline Selector** - Switch between named Bitbucket pipelines (default, branches, PRs, tags, custom) without leaving the panel
- **⚡ Instant Visualization** - Works directly from the editor with no external tools needed
- **📁 Context Menu Integration** - Right-click any YAML file to visualize

## Installation

### From VS Code Marketplace

1. Open VS Code
2. Go to Extensions (`Ctrl+Shift+X` / `Cmd+Shift+X`)
3. Search for "Pipeline Visualizer"
4. Click **Install**

**Or install directly:**
- [Open in VS Code](vscode:extension/DannydeHaan.pipeline-visualizer)
- [Marketplace Page](https://marketplace.visualstudio.com/items?itemName=DannydeHaan.pipeline-visualizer)

### From Command Line

```bash
code --install-extension DannydeHaan.pipeline-visualizer
```

## Usage

### From Editor

1. Open any supported CI/CD pipeline YAML file (Azure DevOps, GitHub Actions, GitLab, AWS CodeBuild, or Bitbucket)
2. Click the **graph icon** in the editor title bar, OR
3. Right-click in the editor and select **"Pipeline: Visualize"**, OR
4. Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and run **"Pipeline: Visualize"**

The extension will:
- Automatically detect which platform your pipeline is for
- Generate an interactive visualization
- Open it in a new panel next to your editor

### Exploring the Visualization

- **View Overview** - See all stages/jobs with their relationships
- **Click Steps** - Click any step to see detailed information including:
  - Scripts and commands
  - Task/action configurations
  - Environment variables
  - Conditions and timeouts
  - Raw step data
- **Mermaid Diagram** - Visual flowchart showing pipeline flow

## Requirements

- VS Code version 1.85.0 or higher
- YAML files must be valid syntax

## Supported Formats

### Azure DevOps Pipelines
- Stages, jobs, and steps; stage-less pipelines (top-level `jobs:` or `steps:` only)
- Stage dependency graph from `dependsOn`
- Deployment jobs with `runOnce`, `rolling` and `canary` strategies and their lifecycle hooks
- Manual approval gates and manual stages (`trigger: manual`)
- Stage and job conditions, `isSkippable`, `lockBehavior`
- Job matrix / parallel strategies, containers, and services
- Stage, job, and step `template:` references and `extends:`
- Parameters, variables, resources, pools, and triggers

### GitHub Actions Workflows
- Job dependency graph from `needs:` (independent jobs run in parallel)
- Actions (`uses:`), scripts (`run:`), and step conditions
- Reusable workflow jobs (`jobs.<id>.uses`) with `with` and `secrets`
- Matrix strategies with `include` / `exclude`, `fail-fast`, `max-parallel`
- Triggers with filters, schedules (including `timezone`), and `workflow_dispatch` / `workflow_call` inputs
- Environments (including `deployment: false`), service containers, containers
- Concurrency, permissions, timeouts, and outputs

### GitLab CI/CD Pipelines
- Jobs and stages, including `.pre` and `.post`
- Job-level dependency graph when `needs:` is used
- `extends:` and `!reference` resolution
- Downstream pipelines (`trigger:`), `parallel` / `parallel:matrix`
- CI/CD components, `spec:inputs` (including conditional rules), and job `inputs`
- `include:` sources, `workflow:` rules and `auto_cancel`
- Rules, artifacts, caches, services, environments, and other job settings

### AWS CodeBuild Buildspec
- Build phases (install, pre-build, build, post-build) with `on-failure` and `run-as`
- Batch builds: `build-graph` dependency graph, `build-list`, `build-matrix`, `build-fanout`
- Runtime versions
- Artifacts and secondary artifacts
- Cache configuration (`key`, `fallback-keys`, `action`)
- Environment variables, secrets, shell, and proxy settings
- Report groups

### AWS CodePipeline (CloudFormation)
- Pipeline stages and actions, grouped by `RunOrder` (parallel actions)
- V2 pipelines: execution mode, Git triggers, and pipeline variables
- Stage conditions (`BeforeEntry`, `OnSuccess`, `OnFailure`)
- `Commands` actions and manual approval actions
- CodeBuild project resources

### Bitbucket Pipelines
- Default, branch, PR, tag, and custom pipeline variants
- Pipeline selector dropdown to switch between named pipelines
- Parallel step groups drawn as parallel branches
- Stages and deployment steps, including manual stages and conditions
- Pipes (`pipe:`) and agentic steps (`agent:`)
- Event triggers (`triggers:`), imported pipelines, and custom pipeline variables
- Service containers, caches, clone options, and runtime settings

## Extension Settings

This extension contributes the following settings:

* `pipelineVisualizer.diagramLayout`: Control the orientation of Mermaid diagrams
  - `automatic` (default): Horizontal for ≤6 stages, vertical for more
  - `horizontal`: Always left-to-right layout
  - `vertical`: Always top-to-bottom layout

* `pipelineVisualizer.colorTheme`: Control the color theme of the visualization panel
  - `dark` (default): Dark background with vibrant multi-color palette
  - `light`: Light background with deep, saturated colors
  - `ocean`: Deep navy background with blue spectrum palette
  - `forest`: Dark green background with earthy green palette
  - `sunset`: Dark amber background with warm orange and red palette
  - `monochrome`: Near-black background with blue-grey palette
  - `colorblind`: Dark background with Okabe-Ito palette — safe for deuteranopia, protanopia, and tritanopia
  - `highcontrast`: Near-black background with IBM colorblind palette — WCAG AA contrast and broad colorblind safety

## Known Issues

- Very large pipeline files (>1000 lines) may take a moment to render
- Complex Mermaid diagrams with many dependencies might need horizontal scrolling
- If the visualization panel shows a "Scripts Failed to Load" error, refresh the panel or reinstall the extension (Mermaid and js-yaml are bundled; no internet access is required)

## Support This Project

If you find this extension helpful:
- ⭐ **Star the repository** on [GitHub](https://github.com/ThatInfraDba/PipelineVisualizer)
- 💬 **Share it** with your team and colleagues
- 🐛 **Report bugs** or suggest features via GitHub Issues
- 💖 **Sponsor development** via [GitHub Sponsors](https://github.com/sponsors/ThatInfraDba)

**Using this extension in your company?** Consider supporting its development through GitHub Sponsors to help keep the project actively maintained and ensure compatibility with the latest VS Code versions.

---

## Release Notes

### 1.8.0

- **Mermaid 13** — the bundled diagram library is upgraded from 12.4.1 to 13.0.0. The extension download shrinks from 2.2 MB to 1.4 MB
- **Diagram look** — labels use Arial, and the Start / End nodes follow the diagram theme's colors
- Clicking a diagram node still scrolls to its stage or job

### 1.7.2

- **YAML parser updated** — `js-yaml` 5.6.1 (from 5.5.0)
- **Dependency updates** — eslint 10.17.0, typescript-eslint 8.77.0 and @vscode/test-electron 4.0.0
- **Dev dependency advisories cleared** — `es-toolkit` and `semver` advisories reported by `npm audit` are resolved. Neither affects the shipped extension

### 1.7.1

- **Mermaid 12.4.1** — the bundled diagram library is updated from 12.3.0
- **Dev dependency advisories cleared** — `cross-spawn`, `dompurify` and `minimatch` advisories reported by `npm audit` are resolved. These packages are build / test tools only and are not shipped in the extension; the DOMPurify copy bundled inside Mermaid is unaffected because the advisories require `SAFE_FOR_TEMPLATES`, which is not enabled

### 1.7.0

- **Mermaid 12.3.0** — the bundled diagram library is updated from 12.2.0
- **Dev dependency advisories cleared** — `minimatch` and `glob` advisories reported by `npm audit` through `typescript-eslint` and `mocha` are resolved; `npm audit` is clean again. These packages are build / test tools only and are not shipped in the extension

### 1.6.0

- **Mermaid 12** — the bundled diagram library is upgraded from 10.9.8 to 12.2.0, clearing the remaining `npm audit` advisory ([#39](https://github.com/ThatInfraDba/PipelineVisualizer/issues/39))
- **Diagram labels shown as plain text** — stage / job names containing HTML now display literally inside diagrams instead of being rendered as (sanitized) markup, and double quotes are preserved

### 1.5.1

Security:
- **Mermaid bundled and pinned** — Mermaid 10.9.8 now ships inside the extension instead of loading `mermaid@10` from `cdn.jsdelivr.net`, and the webview Content Security Policy no longer allows any CDN scripts. Diagrams also render offline
- **Diagram labels escaped** — stage / job names from the YAML can no longer inject HTML into the visualization panel; Mermaid now runs with `securityLevel: 'strict'`
- Dev dependency `serialize-javascript` updated (GHSA-m5mm-p8h7-m29v)

### 1.5.0

New Features:
- **Dependency-graph diagrams** — diagrams follow `needs` (GitHub, GitLab), `dependsOn` (Azure), batch `depend-on` (CodeBuild) and Bitbucket parallel groups instead of always drawing a straight line
- **Bitbucket** — event triggers, agentic steps, imported pipelines, custom pipeline variables, clone / runtime / OIDC / self-hosted runner settings, stage conditions and manual stages
- **GitLab** — `extends:` and `!reference` resolution, downstream pipelines, `parallel:matrix`, `include:` sources, detailed rules, job `inputs` and conditional `spec:inputs`
- **AWS CodeBuild** — batch builds (graph, list, matrix, fan-out), phase `on-failure` / `run-as`, cache keys, proxy and report groups
- **AWS CodePipeline** — parallel actions by `RunOrder`, V2 triggers / variables / execution mode, stage conditions, `Commands` and manual approval actions
- **GitHub Actions** — reusable workflows, matrix strategies, schedules with time zones, `workflow_dispatch` inputs, environments with `deployment: false`, service `entrypoint` / `command`
- **Azure DevOps** — deployment job strategies (previously showed no steps), templates and `extends:`, parameters and resources, manual stages and stage / job settings

See [CHANGELOG.md](CHANGELOG.md) for the full list. Tracked in [#34](https://github.com/ThatInfraDba/PipelineVisualizer/issues/34).

### 1.4.1

Bug Fixes:
- **Bitbucket `pipe:` / `agent:` steps showed as `[object Object]`** — now shown as readable `🔌 pipe:` / `🤖 agent:` entries ([#29](https://github.com/ThatInfraDba/PipelineVisualizer/issues/29))
- **GitLab jobs in `.pre` / `.post` or undeclared stages were dropped** — `.pre` / `.post` now always render first / last, and jobs in undeclared stages are shown with a warning ([#30](https://github.com/ThatInfraDba/PipelineVisualizer/issues/30))
- **GitLab CI/CD components and `spec:inputs` files failed to parse** — multi-document files are now supported, with declared inputs shown in their own section ([#31](https://github.com/ThatInfraDba/PipelineVisualizer/issues/31))
- **AWS CodeBuild secondary artifacts were not shown** — `secondary-artifacts` and artifact options (`discard-paths`, `exclude-paths`, `s3-prefix`, `enable-symlinks`) now render ([#32](https://github.com/ThatInfraDba/PipelineVisualizer/issues/32))
- **Azure DevOps pipelines without `stages:` rendered empty** — jobs-only and steps-only pipelines now render, and the Pool card shows `vmImage` ([#33](https://github.com/ThatInfraDba/PipelineVisualizer/issues/33))

### 1.4.0

New Features:
- **Integration test suite** — VS Code integration tests render every sample pipeline and verify platform detection and invalid-YAML handling
- **CI and Dependabot** — every push/PR runs compile, lint, `npm audit` and the integration tests; weekly dependency update PRs

Security:
- **Updated `brace-expansion` and `serialize-javascript`** via `npm audit fix` — resolves DoS and XSS advisories

Maintenance:
- **Bumped `js-yaml`** (4.3.2 → 5.5.0) — webview now loads the bundled `dist/browser/js-yaml.umd.min.js`
- **Bumped dev tooling** — ESLint 10 (migrated to flat config), TypeScript 6.0, typescript-eslint 8.71, Mocha 12.0.3, `@types/node` 26
- **Fixed: broken `npm run lint`** that silently blocked `npm test`

### 1.3.3

Security:
- **Bumped `js-yaml`** (4.1.1 → 4.3.2) — fixes quadratic-complexity DoS in merge-key/`!!omap` handling
- **Bumped `@typescript-eslint/eslint-plugin` and `@typescript-eslint/parser`** (6.21.0 → 8.70.0) — resolves transitive ReDoS in `minimatch`
- **Updated `brace-expansion`** via `npm audit fix` — resolves DoS advisories

### 1.3.2

Bug Fixes:
- **Fixed: Blank visualization panel — js-yaml CDN dependency** — v1.3.0 reverted to loading js-yaml from CDN, breaking rendering in environments without `cdn.jsdelivr.net` access. Now loads from the bundled `node_modules/js-yaml/dist/js-yaml.min.js` — no internet required for YAML parsing

### 1.3.1

Bug Fixes:
- **Fixed: v1.3.0 missing prior fixes** — v1.3.0 was tagged before merging into main and was missing v1.2.2–v1.2.5 fixes (VSIX packaging, js-yaml bundling, LF line endings, AWS blank panel). This release is a corrected build from the proper base.

### 1.3.0

New Features:
- **Colorblind-accessible themes** — two new themes selectable via `pipelineVisualizer.colorTheme`:
  - `colorblind`: dark background using the Okabe-Ito palette, safe for deuteranopia, protanopia, and tritanopia
  - `highcontrast`: near-black background using the IBM colorblind palette, WCAG AA contrast with broad colorblind safety

Bug Fixes:
- **Fixed: Blank visualization panel** — switched to nonce-based CSP; `'unsafe-inline'` is no longer reliably honoured in newer VS Code versions
- **Fixed: Blank visualization panel (persistent SyntaxError)** — moved the webview rendering script to an external static file; VS Code webview's Chromium version was rejecting the large inline script embedded in a template literal with CRLF endings. Config is now a tiny inline object; YAML is delivered via postMessage
- **Fixed: Step detail popups not opening** — inline `onclick=` handlers in dynamically-injected HTML are blocked by the nonce-based CSP. Replaced with `data-step` attributes and a delegated click listener; Refresh button fixed by the same mechanism

### 1.2.5

Bug Fixes:
- **Fixed: Blank visualization panel for AWS CodeBuild and AWS CodePipeline files** — a TypeScript template literal escape error (`\'` → `'` in output instead of `\'`) produced a `SyntaxError: Unexpected string` in the generated webview script, preventing all rendering from executing and leaving the panel empty for all AWS file types.

### 1.2.4

Bug Fixes:
- **Fixed: Extension not loading after install — root cause** — `node_modules/**` in `.vscodeignore` was blocking `vsce` from bundling `js-yaml` into the VSIX. The `require("js-yaml")` call at module load time threw `MODULE_NOT_FOUND`, preventing the extension from activating entirely. Removing `node_modules/**` from `.vscodeignore` lets `vsce` bundle production dependencies as intended.

### 1.2.3

Bug Fixes:
- **Fixed: Compiled output perpetually showing as modified in git** — added `.gitattributes` to enforce LF line endings for JS/TS/JSON/YAML files, resolving the CRLF mismatch that caused `out/extension.js` and `out/visualizerPanel.js` to always appear dirty on Windows.

### 1.2.2

Bug Fixes:
- **Fixed: Extension not loading after install (v1.2.1 fix incomplete)** — `!out/**` in `.vscodeignore` cannot override a gitignored parent directory due to how `vsce` enforces git's parent-directory rule. Removed `out` from `.gitignore` entirely — the compiled output is now always included in the VSIX package.

### 1.2.1

Bug Fixes:
- **Fixed: Extension not loading after install** — compiled output was excluded from the VSIX package due to a `.gitignore` conflict, causing `command 'pipelineVisualizer.visualize' not found` on every fresh installation
- **Fixed: Blank visualization panel for AWS files** — initialization errors now show a visible message instead of silently leaving the panel empty
- **Fixed: AWS CloudFormation stage click navigation** — clicking pipeline stage nodes in the diagram now correctly scrolls to the corresponding detail card

### 1.2.0

New Platform Support:
- **GitLab CI/CD** — visualize `.gitlab-ci.yml` files with jobs, stages, dependencies, and artifacts
- **AWS CodeBuild** — visualize `buildspec.yml` files with build phases, runtimes, and artifacts
- **Bitbucket Pipelines** — visualize `bitbucket-pipelines.yml` files with a pipeline selector dropdown for switching between default, branch, PR, tag, and custom pipeline variants

New Features:
- **Color Themes** — six built-in themes (dark, light, ocean, forest, sunset, monochrome) configurable via extension settings

### 1.1.0

Bug Fixes:
- Fixed Mermaid syntax error ("Syntax error in text") when pipeline job or stage names contain special characters such as `{`, `}`, `[`, or `]`
- GitHub Actions job names using expression syntax (e.g. `${{ inputs.config_file }}`) no longer break the diagram renderer
- Applies to both GitHub Actions workflows and Azure DevOps pipelines

### 1.0.3

Approval Gates Support:
- Manual approval gates visualization for Azure DevOps pipelines
- Shows approvers, timeout settings, and instructions in dedicated sections
- Protected environment indicators for GitHub Actions workflows
- Improved readability with better color contrast
- Bug fixes for visualization rendering

### 1.0.0

Initial release of Pipeline Visualizer:
- Auto-detection of Azure DevOps and GitHub Actions pipelines
- Interactive Mermaid diagrams with clickable nodes
- Color-coded stages (blue, green, orange, purple, teal, red)
- Detailed step inspection modal
- Platform-specific theming
- Command palette and context menu integration
- Refresh button to update visualizations
- Configurable diagram layout (automatic, horizontal, vertical)
- Smart error handling with helpful tips
- White arrows on dark backgrounds for better visibility

## Contributing

Found a bug or have a feature request? Please open an issue on our [GitHub repository](https://github.com/ThatInfraDba/PipelineVisualizer).

## License

This extension is released under the **MIT License**.

### What does the MIT License mean?

The MIT License is one of the most permissive and popular open-source licenses. It means:

## Acknowledgments

- Built with modern VS Code Extension APIs
- Powered by [Mermaid.js](https://mermaid.js.org/) for diagrams
- YAML parsing by [js-yaml](https://github.com/nodeca/js-yaml)
- **Created with AI assistance** 

---

**Enjoy visualizing your pipelines! 🚀**
