<p align="center">
    <img src="https://raw.githubusercontent.com/PKief/vscode-material-icon-theme/ec559a9f6bfd399b82bb44393651661b08aaf7ba/icons/folder-markdown-open.svg" align="center" width="30%">
</p>
<p align="center"><h1 align="center">DISCORD-BOT-TEMPLATE</h1></p>
<p align="center">
	<em>Empower Your Discord with Seamless Bot Magic!</em>
</p>
<p align="center">
	<img src="https://img.shields.io/github/license/Dippys/Discord-Bot-Template?style=default&logo=opensourceinitiative&logoColor=white&color=0080ff" alt="license">
	<img src="https://img.shields.io/github/last-commit/Dippys/Discord-Bot-Template?style=default&logo=git&logoColor=white&color=0080ff" alt="last-commit">
	<img src="https://img.shields.io/github/languages/top/Dippys/Discord-Bot-Template?style=default&color=0080ff" alt="repo-top-language">
	<img src="https://img.shields.io/github/languages/count/Dippys/Discord-Bot-Template?style=default&color=0080ff" alt="repo-language-count">
</p>
<br>

##  Table of Contents

- [ Overview](#-overview)
- [ Features](#-features)
- [ Project Structure](#-project-structure)
  - [ Project Index](#-project-index)
- [ Getting Started](#-getting-started)
  - [ Prerequisites](#-prerequisites)
  - [ Installation](#-installation)
  - [ Environment Variables](#-environment-variables)
  - [ Usage](#-usage)
- [ Project Roadmap](#-project-roadmap)
- [ Contributing](#-contributing)
- [ License](#-license)
- [ Acknowledgments](#-acknowledgments)

---

##  Overview

The Discord-Bot-Template project offers a robust foundation for building interactive Discord bots, streamlining development with pre-configured features like event handling, command management, and API integration. It runs on [NestJS](https://nestjs.com/) with the [Fastify](https://fastify.dev/) platform, persists data to [MongoDB](https://www.mongodb.com/), and validates all configuration and untrusted input with [Zod](https://zod.dev/). Ideal for developers seeking to create engaging Discord experiences, it ensures code reliability and maintainability, enhancing user interaction and simplifying bot deployment.

---

##  Features

|      | Feature         | Summary       |
| :--- | :---:           | :---          |
| ⚙️  | **Architecture**  | <ul><li>NestJS modules/controllers/guards on top of the `Fastify` platform adapter for the HTTP layer.</li><li>Singleton managers for non-HTTP core components: `DiscordManager`, `Database` (MongoDB), `CacheManager`, `EventManager`, `EnvManager`.</li><li>Centralized event management through `EventManager` to ensure consistent communication between components.</li></ul> |
| 🔩 | **Code Quality**  | <ul><li>Incorporates `Qodana` for static code analysis, ensuring adherence to coding standards.</li><li>Strict type-checking enforced by `TypeScript`, with all environment variables and untrusted request bodies validated at runtime by `Zod`.</li><li>Consistent dependency management with lockfiles to prevent version conflicts.</li></ul> |
| 📄 | **Documentation** | <ul><li>Comprehensive setup and usage instructions provided in `README.md`.</li><li>Codebase primarily written in `TypeScript`, ensuring clear type definitions and interfaces.</li><li>Detailed configuration files like `tsconfig.json` and `qodana.yaml` for developers.</li></ul> |
| 🔌 | **Integrations**  | <ul><li>Seamless integration with `discord.js` for bot functionalities.</li><li>`NestJS` + `Fastify` for the web server and REST/webhook routing.</li><li>Database interactions managed through the official `mongodb` driver.</li></ul> |
| 🧩 | **Modularity**    | <ul><li>Modular design with separate directories for Discord interactions, events, and web controllers.</li><li>Dynamic loading of interaction modules for easy scalability and maintenance.</li><li>Encapsulation of logic in managers like `DiscordManager` and `Database`, and in Nest modules like `WebModule`.</li></ul> |
| ⚡️  | **Performance**   | <ul><li>Efficient resource management through singleton patterns for core services.</li><li>Fastify as the HTTP engine for lower overhead than Express.</li><li>`tsx` + `nodemon` for fast automatic server restarts during development.</li></ul> |
| 🛡️ | **Security**      | <ul><li>Secure communication with Discord via ed25519 signature validation using `tweetnacl`, implemented as a Nest guard.</li><li>Environment variables parsed and validated against a `Zod` schema at startup — the app refuses to boot with missing/invalid config instead of failing silently.</li><li>Incoming webhook payloads validated against `Zod` schemas before being handled.</li></ul> |

---

##  Project Structure

```sh
└── Discord-Bot-Template/
    ├── README.md
    ├── package.json
    ├── qodana.yaml
    ├── src
    │   ├── app.module.ts
    │   ├── main.ts
    │   ├── discord
    │   ├── lib
    │   └── web
    └── tsconfig.json
```

###  Project Index
<details open>
	<summary><b><code>DISCORD-BOT-TEMPLATE/</code></b></summary>
	<details> <!-- __root__ Submodule -->
		<summary><b>__root__</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b>tsconfig.json</b></td>
				<td>- Configures the TypeScript compiler, including <code>experimentalDecorators</code> and <code>emitDecoratorMetadata</code> required by NestJS's decorator-based DI.</td>
			</tr>
			<tr>
				<td><b>qodana.yaml</b></td>
				<td>- Configures the Qodana static code analysis tool, run in CI to flag issues early.</td>
			</tr>
			<tr>
				<td><b>package.json</b></td>
				<td>- Declares dependencies (NestJS, Fastify, MongoDB driver, Zod, discord.js, ...) and the <code>build</code> / <code>start</code> / <code>dev</code> scripts.</td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- src Submodule -->
		<summary><b>src</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b>main.ts</b></td>
				<td>- Entry point. Initializes the singleton managers (env, event bus, Mongo, cache, Discord client), bootstraps the Nest application on the Fastify adapter, registers a custom raw-body-capturing JSON content-type parser (needed for Discord signature verification), and starts the HTTP server.</td>
			</tr>
			<tr>
				<td><b>app.module.ts</b></td>
				<td>- Root Nest module, imports <code>WebModule</code>.</td>
			</tr>
			</table>
			<details>
				<summary><b>web</b></summary>
				<blockquote>
					<table>
					<tr>
						<td><b>web.module.ts</b></td>
						<td>- Declares the HTTP controllers (<code>ApiController</code>, <code>DiscordController</code>) and the <code>DiscordSignatureGuard</code> provider.</td>
					</tr>
					<tr>
						<td><b>api/api.controller.ts</b></td>
						<td>- A trivial <code>POST /api/test</code> echo endpoint for sanity-checking the server.</td>
					</tr>
					<tr>
						<td><b>discord/discord.controller.ts</b></td>
						<td>- Handles <code>POST /api/discord/discord-webhook</code>. Validates the request body against a Zod schema, then dispatches recognized Discord event types (<code>APPLICATION_AUTHORIZED</code>, <code>ENTITLEMENT_CREATE</code>, <code>QUEST_USER_ENROLLMENT</code>) onto <code>EventManager</code>.</td>
					</tr>
					<tr>
						<td><b>discord/discord-signature.guard.ts</b></td>
						<td>- Nest <code>CanActivate</code> guard that verifies the <code>x-signature-ed25519</code> / <code>x-signature-timestamp</code> headers against <code>DISCORD_PUBLIC_KEY</code> using the raw request body captured in <code>main.ts</code>.</td>
					</tr>
					<tr>
						<td><b>common/zod-validation.pipe.ts</b></td>
						<td>- Generic, reusable Nest pipe that validates a request body against any Zod schema and returns a <code>400</code> with a detailed error tree on failure.</td>
					</tr>
					</table>
				</blockquote>
			</details>
			<details>
				<summary><b>lib</b></summary>
				<blockquote>
					<table>
					<tr>
						<td><b>env.ts</b></td>
						<td>- Loads <code>.env</code> and parses <code>process.env</code> against a Zod schema at startup. Throws immediately with a readable error if a required variable is missing or malformed, instead of the app silently running with <code>undefined</code> config.</td>
					</tr>
					<tr>
						<td><b>eventManager.ts</b></td>
						<td>- Singleton `EventEmitter` wrapper used to decouple Discord/webhook events from their handlers.</td>
					</tr>
					<tr>
						<td><b>cacheManager.ts</b></td>
						<td>- Singleton in-memory cache (`node-cache`) for ad-hoc caching needs.</td>
					</tr>
					<tr>
						<td><b>discordManager.ts</b></td>
						<td>- Owns the `discord.js` `Client`, logs in, loads/registers interactions, and routes `InteractionCreate` events to `InteractionHandler`.</td>
					</tr>
					<tr>
						<td><b>mongoManager.ts</b></td>
						<td>- Singleton MongoDB connection manager (official `mongodb` driver). Exposes `getDb()`, `ping()`, and `connect()`.</td>
					</tr>
					</table>
				</blockquote>
			</details>
			<details>
				<summary><b>discord</b></summary>
				<blockquote>
					<table>
					<tr>
						<td><b>eventHandler.ts</b></td>
						<td>- Dynamically loads event modules from <code>discord/events/*</code> and registers them with <code>EventManager</code>.</td>
					</tr>
					<tr>
						<td><b>types.ts</b></td>
						<td>- Shared interfaces for slash commands, context menus, buttons, modals, select menus, and autocomplete interactions.</td>
					</tr>
					<tr>
						<td><b>InteractionHandler.ts</b></td>
						<td>- Dynamically loads interaction modules from <code>discord/Interactions/*</code>, registers them with Discord's API, and dispatches incoming interactions to the right handler.</td>
					</tr>
					</table>
					<details>
						<summary><b>Interactions</b></summary>
						<blockquote>
							Example modules under <code>slash/</code>, <code>buttons/</code>, <code>select-menus/</code>, <code>modals/</code>, <code>autocomplete/</code>, and <code>context-menus/{user,message}/</code> — each a self-contained command/component you can copy to add your own.
						</blockquote>
					</details>
					<details>
						<summary><b>events</b></summary>
						<blockquote>
							<code>ApplicationAuthorized/index.ts</code> — sends a welcome message with onboarding buttons when a user authorizes the app, triggered by the <code>application_authorized</code> event emitted from the Discord webhook controller.
						</blockquote>
					</details>
				</blockquote>
			</details>
		</blockquote>
	</details>
</details>

---
##  Getting Started

###  Prerequisites

Before getting started with Discord-Bot-Template, ensure your runtime environment meets the following requirements:

- **Programming Language:** TypeScript (compiled/run with the TypeScript 7 native compiler + `tsx` for dev)
- **Runtime:** Node.js 20+
- **Package Manager:** `pnpm` (this repo ships a `pnpm-lock.yaml`/`pnpm-workspace.yaml`); `npm` works too if you prefer
- **Database:** A reachable MongoDB instance (local via Docker, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- **Discord Application:** A bot application created in the [Discord Developer Portal](https://discord.com/developers/applications)


###  Installation

1. Clone the Discord-Bot-Template repository:
```sh
❯ git clone https://github.com/Dippys/Discord-Bot-Template
```

2. Navigate to the project directory:
```sh
❯ cd Discord-Bot-Template
```

3. Install the project dependencies:

**Using `pnpm`**
```sh
❯ pnpm install
```

**Using `npm`**
```sh
❯ npm install
```


###  Environment Variables

Copy `.env.example` to `.env`:
```sh
❯ cp .env.example .env
```

`src/lib/env.ts` validates every variable below with Zod at startup — the process exits immediately with a readable error if something required is missing or malformed, rather than running with broken config.

**Required**

| Variable | Description | Where to get it |
| :--- | :--- | :--- |
| `DISCORD_TOKEN` | Your bot's secret token, used to log in to the Discord gateway. | [Developer Portal](https://discord.com/developers/applications) → your app → **Bot** tab → "Reset Token" / "Copy". Keep this secret — treat it like a password. |
| `DISCORD_CLIENT_ID` | Your application's public ID. | Developer Portal → your app → **General Information** tab → "Application ID". |
| `DISCORD_PUBLIC_KEY` | Used to verify that incoming webhook requests genuinely came from Discord (ed25519 signature check in `discord-signature.guard.ts`). | Developer Portal → your app → **General Information** tab → "Public Key". |
| `MONGO_URI` | Connection string for your MongoDB instance. | A local Mongo: `mongodb://127.0.0.1:27017`. A hosted Atlas cluster: copy the `mongodb+srv://...` URI from the Atlas "Connect" dialog. |
| `MONGO_DB_NAME` | Name of the database the bot will read/write. | Any name you choose, e.g. `discord-bot`; MongoDB creates it on first write — no manual setup required. |

**Optional** (the schema supplies a default if omitted)

| Variable | Default | Description |
| :--- | :--- | :--- |
| `DISCORD_CLIENT_SECRET` | *(none)* | Only needed if you add OAuth2 flows later; unused by the current codebase. |
| `DISCORD_TEST_GUILD_ID` | `""` | Your test server's ID (enable Developer Mode in Discord settings, then right-click the server icon → "Copy Server ID"). Lets you register commands to one guild instantly instead of waiting on global propagation. |
| `DISCORD_USE_GLOBAL_INTERACTIONS` | `false` | `true` registers slash/context-menu commands globally (can take up to ~1 hour to propagate); `false` registers them only to `DISCORD_TEST_GUILD_ID` (near-instant, good for development). |
| `REGISTER_INTERACTIONS` | `false` | `true` re-registers all commands with Discord on startup. Set to `true` once after adding/changing a command, then you can leave it `false` for faster subsequent boots. |
| `PORT` | `3000` | Local port the Fastify server listens on. |

Getting your bot into a server to test with: in the Developer Portal, go to **OAuth2 → URL Generator**, check the `bot` and `applications.commands` scopes, pick the permissions your commands need, then open the generated URL and select your test server.


###  Usage

Run the bot in development (auto-restarts on file changes):
```sh
❯ pnpm dev
```

Build and run a production bundle:
```sh
❯ pnpm build
❯ pnpm start
```

(Swap `pnpm` for `npm run` and `npm start` if you're using npm.)

---

##  Contributing

- **💬 [Join the Discussions](https://github.com/Dippys/Discord-Bot-Template/discussions)**: Share your insights, provide feedback, or ask questions.
- **🐛 [Report Issues](https://github.com/Dippys/Discord-Bot-Template/issues)**: Submit bugs found or log feature requests for the `Discord-Bot-Template` project.
- **💡 [Submit Pull Requests](https://github.com/Dippys/Discord-Bot-Template/blob/main/CONTRIBUTING.md)**: Review open PRs, and submit your own PRs.

<details closed>
<summary>Contributing Guidelines</summary>

1. **Fork the Repository**: Start by forking the project repository to your github account.
2. **Clone Locally**: Clone the forked repository to your local machine using a git client.
   ```sh
   git clone https://github.com/Dippys/Discord-Bot-Template
   ```
3. **Create a New Branch**: Always work on a new branch, giving it a descriptive name.
   ```sh
   git checkout -b new-feature-x
   ```
4. **Make Your Changes**: Develop and test your changes locally.
5. **Commit Your Changes**: Commit with a clear message describing your updates.
   ```sh
   git commit -m 'Implemented new feature x.'
   ```
6. **Push to github**: Push the changes to your forked repository.
   ```sh
   git push origin new-feature-x
   ```
7. **Submit a Pull Request**: Create a PR against the original project repository. Clearly describe the changes and their motivations.
8. **Review**: Once your PR is reviewed and approved, it will be merged into the main branch. Congratulations on your contribution!
</details>

<details closed>
<summary>Contributor Graph</summary>
<br>
<p align="left">
   <a href="https://github.com{/Dippys/Discord-Bot-Template/}graphs/contributors">
      <img src="https://contrib.rocks/image?repo=Dippys/Discord-Bot-Template">
   </a>
</p>
</details>

---

##  License

This project is protected under the [UNLICENCE](https://choosealicense.com/licenses/unlicense/) License. For more details, refer to the [UNLICENCE](https://choosealicense.com/licenses/unlicense/) file.

---
