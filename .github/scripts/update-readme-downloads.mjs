// Rewrites the download lists in README.md (between the downloads:start and downloads:end markers) from this
// repository's releases: for each app, the newest versions with a direct link to their installer.
//
// Usage: node .github/scripts/update-readme-downloads.mjs [owner/repo]
// The repository defaults to GITHUB_REPOSITORY; GITHUB_TOKEN is used when set (public repositories work without it).

import { readFileSync, writeFileSync } from "node:fs";

/** How many versions each app lists, the newest first. */
const VERSIONS_SHOWN = 6;

const APPS = [
  {
    title: "Prinstant Desktop (Windows)",
    tagPrefix: "desktop-v",
    channelTag: "desktop-prod-channel",
    channelFile: "Prinstant-Desktop-Setup.exe",
    isInstaller: (name) => /-setup\.exe$/i.test(name),
  },
  {
    title: "PRINSTANT Kiosk (Ubuntu 26.04)",
    tagPrefix: "kiosk-v",
    channelTag: "kiosk-prod-channel",
    channelFile: "Prinstant-Kiosk-Setup.deb",
    isInstaller: (name) => name.endsWith(".deb"),
  },
];

const START = "<!-- downloads:start -->";
const END = "<!-- downloads:end -->";
const README = "README.md";

const repo = process.argv[2] || process.env.GITHUB_REPOSITORY;
if (!repo) {
  console.error("No repository: pass owner/repo or set GITHUB_REPOSITORY.");
  process.exit(1);
}

/** Every published release of the repository (drafts left out). */
async function listReleases() {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "readme-downloads" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const releases = [];
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, { headers });
    if (!res.ok) throw new Error(`GitHub API answered ${res.status} for page ${page} of ${repo}'s releases`);
    const batch = await res.json();
    releases.push(...batch);
    if (batch.length < 100) break;
  }
  return releases.filter((r) => !r.draft && r.published_at);
}

/** 8 Dec 2026 */
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function appSection(app, releases) {
  const versions = releases
    .filter((r) => r.tag_name.startsWith(app.tagPrefix))
    // Shop versions only: no pre-releases or test builds (e.g. 0.1.1-dev.8).
    .filter((r) => !r.prerelease && !r.tag_name.slice(app.tagPrefix.length).includes("-"))
    .map((r) => ({ release: r, installer: r.assets.find((a) => app.isInstaller(a.name)) }))
    .filter((v) => v.installer)
    .sort((a, b) => new Date(b.release.published_at) - new Date(a.release.published_at))
    .slice(0, VERSIONS_SHOWN);

  const latestLink = `https://github.com/${repo}/releases/download/${app.channelTag}/${app.channelFile}`;
  const lines = [`**${app.title}:**`, `[Download the latest version](${latestLink})`, ""];
  if (versions.length === 0) return lines.join("\n");

  lines.push("| Version | Released | Download |", "|---|---|---|");
  versions.forEach(({ release, installer }, i) => {
    const version = release.tag_name.slice(app.tagPrefix.length) + (i === 0 ? " (latest)" : "");
    lines.push(`| ${version} | ${formatDate(release.published_at)} | [${installer.name}](${installer.browser_download_url}) |`);
  });
  lines.push("");
  return lines.join("\n");
}

const releases = await listReleases();
const generated = APPS.map((app) => appSection(app, releases)).join("\n");

const readme = readFileSync(README, "utf8");
const start = readme.indexOf(START);
const end = readme.indexOf(END);
if (start === -1 || end === -1 || end < start) {
  console.error(`${README} has no ${START} ... ${END} markers.`);
  process.exit(1);
}
const updated = `${readme.slice(0, start + START.length)}\n${generated}${readme.slice(end)}`;

if (updated === readme) {
  console.log(`${README} is already up to date.`);
} else {
  writeFileSync(README, updated);
  console.log(`${README} updated.`);
}
