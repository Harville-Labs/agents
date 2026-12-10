import { describe, expect, it } from "bun:test";
import { execFileSync } from "node:child_process";
import {
	existsSync,
	lstatSync,
	readdirSync,
	readFileSync,
	readlinkSync,
	realpathSync,
	statSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SAFE_SEGMENT = /^[a-zA-Z0-9._-]+$/;

function readJson(path: string) {
	return JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
}

function frontmatter(path: string) {
	const text = readFileSync(path, "utf8");
	const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	return match ? match[1] : "";
}

function slashCommandEnabled(frontmatterText: string) {
	const lines = frontmatterText.split(/\r?\n/);
	const start = lines.findIndex((line) => /^metadata:\s*$/.test(line));
	if (start === -1) return false;
	for (let i = start + 1; i < lines.length; i++) {
		if (!/^\s+\S/.test(lines[i])) break;
		const match = lines[i].match(/^\s+slash-command:\s*"?([A-Za-z-]+)"?\s*$/);
		if (match) return match[1] === "enabled";
	}
	return false;
}

const claudePlugin = readJson(join(root, ".claude-plugin/plugin.json"));

describe("root marketplace.json", () => {
	it("names harville-labs and hl with source ./.duo-plugin", () => {
		const marketplace = readJson(join(root, "marketplace.json"));
		expect(marketplace.name).toBe("harville-labs");
		expect((marketplace.owner as Record<string, unknown>).name).toBe("Harville Labs");
		const plugins = marketplace.plugins as Array<Record<string, unknown>>;
		expect(plugins).toHaveLength(1);
		expect(plugins[0].name).toBe("hl");
		expect(plugins[0].source).toBe("./.duo-plugin");
	});

	it("leaves the Claude marketplace source at ./", () => {
		const marketplace = readJson(join(root, ".claude-plugin/marketplace.json"));
		const plugins = marketplace.plugins as Array<Record<string, unknown>>;
		expect(plugins[0].source).toBe("./");
	});
});

describe(".duo-plugin/plugin.json", () => {
	it("matches .claude-plugin/plugin.json on name, version, and description", () => {
		const duo = readJson(join(root, ".duo-plugin/plugin.json"));
		expect(duo.name).toBe(claudePlugin.name);
		expect(duo.version).toBe(claudePlugin.version);
		expect(duo.description).toBe(claudePlugin.description);
	});
});

describe(".duo-plugin symlinks", () => {
	for (const name of ["skills", "agents", "rules"]) {
		it(`${name} is a relative symlink to ../${name} inside the repo`, () => {
			const link = join(root, ".duo-plugin", name);
			expect(lstatSync(link).isSymbolicLink()).toBe(true);
			const target = readlinkSync(link);
			expect(target).toBe(`../${name}`);
			expect(target.startsWith("/")).toBe(false);
			const resolved = realpathSync(link);
			expect(resolved).toBe(realpathSync(join(root, name)));
			expect(relative(root, resolved).startsWith("..")).toBe(false);
		});
	}
});

describe("Duo SafePluginFs limits", () => {
	it("keeps every shipped path segment safe and stays within file, depth, and size caps", () => {
		const shipped = execFileSync(
			"git",
			["ls-files", "--cached", "--others", "--exclude-standard", "-z", "skills", "agents", "rules"],
			{ cwd: root, encoding: "utf8" },
		)
			.split("\0")
			.filter(Boolean);

		const bad: string[] = [];
		let files = 1; // .duo-plugin/plugin.json
		let size = statSync(join(root, ".duo-plugin/plugin.json")).size;
		let maxDepth = 1;

		for (const relPath of shipped) {
			const segments = relPath.split("/");
			maxDepth = Math.max(maxDepth, segments.length);
			for (const segment of segments) {
				if (!SAFE_SEGMENT.test(segment) || segment.startsWith("-")) {
					bad.push(relPath);
					break;
				}
			}
			const full = join(root, relPath);
			if (existsSync(full)) {
				const stat = statSync(full);
				if (stat.isFile()) {
					files += 1;
					size += stat.size;
				}
			}
		}

		expect(bad).toEqual([]);
		expect(files).toBeGreaterThan(0);
		expect(files).toBeLessThanOrEqual(2000);
		expect(maxDepth).toBeLessThanOrEqual(12);
		expect(size).toBeLessThanOrEqual(50 * 1024 * 1024);
	});
});

describe("hooks/gitlab-duo.json", () => {
	it("matches the Duo SessionStart hooks schema", () => {
		const doc = readJson(join(root, "hooks/gitlab-duo.json"));
		const hooks = doc.hooks as Record<string, unknown>;
		const sessionStart = hooks.SessionStart as Array<Record<string, unknown>>;
		expect(Array.isArray(sessionStart)).toBe(true);
		expect(sessionStart.length).toBeGreaterThan(0);
		expect(typeof sessionStart[0].matcher).toBe("string");
		expect((sessionStart[0].matcher as string).includes("startup")).toBe(true);
		const inner = sessionStart[0].hooks as Array<Record<string, unknown>>;
		expect(inner[0].type).toBe("command");
		expect(typeof inner[0].command).toBe("string");
		expect((inner[0].command as string).includes("rules/AGENTS.md")).toBe(true);
	});
});

describe("skill slash-command metadata", () => {
	const skillsDir = join(root, "skills");
	const names = readdirSync(skillsDir, { withFileTypes: true })
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name)
		.filter((name) => existsSync(join(skillsDir, name, "SKILL.md")))
		.sort();

	it("enables slash-command for go and everyday skills, not for principle or best-practices skills", () => {
		for (const name of names) {
			const enabled = slashCommandEnabled(frontmatter(join(skillsDir, name, "SKILL.md")));
			const exempt = name.startsWith("principle-") || name.endsWith("-best-practices");
			expect({ name, enabled, exempt }).toEqual({ name, enabled: !exempt, exempt });
		}
	});
});
