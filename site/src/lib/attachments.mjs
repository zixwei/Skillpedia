// Attachment policy for contributor uploads (owner decision 2026-12-16).
//
// Contributors may attach reference files to a skill: scripts, images,
// videos, archives, binaries, effect/result images. Attachments are
// stored in this repository under <slug>/attachments/ so they do not
// depend on external links. They are NOT copied into the site dist:
// the detail page only lists them (name, size, sha256, risk) and links
// to the repository copy, keeping the 950 MB dist guard intact.
// Uploads are reviewed before publishing (pull request); risky types
// are labelled with a download warning, never silently cleared.

export const ATTACHMENT_DIR = 'attachments';
export const MANIFEST_NAME = 'attachments.json';
// GitHub rejects single files over 100 MB; keep headroom for PR review.
export const MAX_FILE_BYTES = 50 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 100 * 1024 * 1024;
export const MAX_FILES = 20;

const KIND_BY_EXT = new Map();
for (const [kind, exts] of Object.entries({
  image: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'ico', 'avif'],
  video: ['mp4', 'webm', 'mov', 'mkv', 'avi'],
  audio: ['mp3', 'wav', 'ogg', 'flac', 'm4a'],
  script: ['py', 'js', 'mjs', 'ts', 'sh', 'bash', 'zsh', 'ps1', 'bat', 'cmd', 'rb', 'pl', 'php', 'lua'],
  archive: ['zip', 'tar', 'gz', 'tgz', 'bz2', 'xz', '7z', 'rar'],
  binary: ['exe', 'dll', 'so', 'dylib', 'bin', 'msi', 'dmg', 'pkg', 'deb', 'rpm', 'apk', 'wasm', 'class', 'jar'],
  document: ['pdf', 'md', 'txt', 'json', 'yaml', 'yml', 'toml', 'csv', 'html', 'css'],
})) {
  for (const ext of exts) KIND_BY_EXT.set(ext, kind);
}

// Risk is a warning label, not a verdict: review happens on the PR.
const RISK_BY_KIND = {
  image: 'low',
  video: 'low',
  audio: 'low',
  document: 'low',
  script: 'medium',
  archive: 'high',
  binary: 'high',
  other: 'medium',
};

export function attachmentKind(name) {
  const ext = String(name).split('.').pop()?.toLowerCase() ?? '';
  return KIND_BY_EXT.get(ext) ?? 'other';
}

export function attachmentRisk(name) {
  return RISK_BY_KIND[attachmentKind(name)];
}

export const DOWNLOAD_WARNING =
  'Contributor attachments may contain malicious scripts, binaries, or ' +
  'archives even after pre-publishing review. Download and open files ' +
  'only in an isolated, monitored environment. Verify file hashes and ' +
  'inspect contents before executing or extracting anything.';

export function isSafeAttachmentName(name) {
  return (
    typeof name === 'string' &&
    name.length > 0 &&
    name.length <= 128 &&
    !name.includes('/') &&
    !name.includes('\\') &&
    !name.includes('..') &&
    !name.startsWith('.') &&
    /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name)
  );
}

// Validate a parsed attachments.json manifest against the files that
// are actually present. `files` is [{name, size, sha256}].
// Returns {ok, errors, entries} where entries carry kind + risk.
export function validateManifest(manifest, files) {
  const errors = [];
  if (!manifest || typeof manifest !== 'object' || !Array.isArray(manifest.files)) {
    return { ok: false, errors: ['manifest must be an object with a files array'], entries: [] };
  }
  if (manifest.files.length > MAX_FILES) {
    errors.push(`too many attachments: ${manifest.files.length} > ${MAX_FILES}`);
  }
  const present = new Map(files.map((f) => [f.name, f]));
  const seen = new Set();
  let total = 0;
  const entries = [];
  for (const item of manifest.files) {
    const name = item?.name;
    if (!isSafeAttachmentName(name)) {
      errors.push(`unsafe attachment name: ${JSON.stringify(name)}`);
      continue;
    }
    if (seen.has(name)) errors.push(`duplicate attachment: ${name}`);
    seen.add(name);
    const file = present.get(name);
    if (!file) {
      errors.push(`manifest lists ${name} but the file is missing`);
      continue;
    }
    if (file.size > MAX_FILE_BYTES) {
      errors.push(`${name} is ${file.size} bytes, over the ${MAX_FILE_BYTES} byte per-file limit`);
    }
    total += file.size;
    if (item.sha256 !== file.sha256) {
      errors.push(`${name} sha256 mismatch: manifest ${item.sha256}, actual ${file.sha256}`);
    }
    if (typeof item.description !== 'string' || item.description.trim() === '') {
      errors.push(`${name} needs a one-line description`);
    }
    // No external links: an attachment is the file itself, in-repo.
    if (item.url !== undefined) {
      errors.push(`${name} must not carry an external url; attach the file itself`);
    }
    entries.push({
      name,
      size: file.size,
      sha256: file.sha256,
      description: item.description ?? '',
      kind: attachmentKind(name),
      risk: attachmentRisk(name),
    });
  }
  for (const name of present.keys()) {
    if (name !== MANIFEST_NAME && !seen.has(name)) {
      errors.push(`file ${name} is present but not listed in the manifest`);
    }
  }
  if (total > MAX_TOTAL_BYTES) {
    errors.push(`attachments total ${total} bytes, over the ${MAX_TOTAL_BYTES} byte limit`);
  }
  return { ok: errors.length === 0, errors, entries };
}

export function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
