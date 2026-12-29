import { join } from "node:path";

export const SKILLS = ["claude", "cline", "codex", "agy", "grok", "kimi", "muse", "qoder", "vibe", "cursor", "pi", "omp", "aider", "warp", "zcode", "commandcode", "devin", "hermes", "openclaw"];

export const EXTRA_ARGS = {
  claude: [],
  cline: [],
  codex: [],
  agy: [],
  grok: [],
  kimi: [],
  muse: [],
  qoder: [],
  vibe: [],
  cursor: [],
  pi: [],
  omp: [],
  aider: [],
  warp: [],
  zcode: [],
  commandcode: [],
  devin: [],
  hermes: [],
  openclaw: [],
};

export const WIN = process.platform === "win32";

export const binaryName = (skill) =>
  skill === "qoder" ? "qodercli"
    : skill === "cursor" ? "cursor-agent"
      : skill === "warp" ? "oz"
        : skill === "commandcode" ? (WIN ? "cmdc" : "cmd")
          : skill;

export const relayPath = (testDir, skill) =>
  join(testDir, "..", "skills", `${skill}-delegate`, "scripts", "relay.mjs");
