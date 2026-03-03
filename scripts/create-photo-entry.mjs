import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const photosDir = path.resolve(__dirname, '../src/content/photos');

function parseArgs(argv) {
  const parsed = {};

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];

    if (!token.startsWith('--')) {
      continue;
    }

    const eqIndex = token.indexOf('=');
    if (eqIndex > -1) {
      const key = token.slice(2, eqIndex);
      const value = token.slice(eqIndex + 1);
      parsed[key] = value;
      continue;
    }

    const key = token.slice(2);
    const next = argv[i + 1];

    if (!next || next.startsWith('--')) {
      parsed[key] = 'true';
      continue;
    }

    parsed[key] = next;
    i += 1;
  }

  return parsed;
}

function titleCase(input) {
  return input
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function humanizeFromId(publicId) {
  const base = publicId.split('/').pop() ?? publicId;
  const words = base.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();

  if (!words) {
    return 'Untitled Photo';
  }

  return titleCase(words);
}

function slugify(input) {
  const normalized = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return normalized || 'photo';
}

function yamlString(input) {
  return JSON.stringify(input);
}

async function getExistingFiles() {
  const entries = await fs.readdir(photosDir, { withFileTypes: true });
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md')).map((entry) => entry.name);
}

async function getMaxOrder(files) {
  let maxOrder = 0;

  for (const file of files) {
    const content = await fs.readFile(path.join(photosDir, file), 'utf8');
    const match = content.match(/^order:\s*(\d+)\s*$/m);
    if (match) {
      const value = Number.parseInt(match[1], 10);
      if (value > maxOrder) {
        maxOrder = value;
      }
    }
  }

  return maxOrder;
}

function getMaxPrefix(files) {
  let maxPrefix = 0;

  for (const file of files) {
    const match = file.match(/^(\d+)-/);
    if (match) {
      const value = Number.parseInt(match[1], 10);
      if (value > maxPrefix) {
        maxPrefix = value;
      }
    }
  }

  return maxPrefix;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const publicId = String(args.id ?? '').trim();

  if (!publicId) {
    console.error('Missing required argument: --id <cloudinary_public_id>');
    process.exit(1);
  }

  const files = await getExistingFiles();
  const maxOrder = await getMaxOrder(files);
  const maxPrefix = getMaxPrefix(files);

  const title = String(args.title ?? humanizeFromId(publicId)).trim();
  const alt = String(args.alt ?? `Photograph by Diego Acuña: ${title}`).trim();
  const featured = String(args.featured ?? 'false').toLowerCase() === 'true';
  const order = Number.parseInt(String(args.order ?? maxOrder + 1), 10);
  const prefix = Number.parseInt(String(args.prefix ?? maxPrefix + 1), 10);
  const location = String(args.location ?? '').trim();
  const shotAt = String(args.shotAt ?? '').trim();
  const category = String(args.category ?? '').trim();
  const requestedOrientation = String(args.orientation ?? '').trim().toLowerCase();

  if (requestedOrientation && requestedOrientation !== 'horizontal' && requestedOrientation !== 'vertical') {
    console.error('Invalid --orientation value. Use "horizontal" or "vertical".');
    process.exit(1);
  }

  const slugBase = slugify(String(args.slug ?? title));
  let filename = `${String(prefix).padStart(2, '0')}-${slugBase}.md`;
  let suffix = 2;

  while (files.includes(filename)) {
    filename = `${String(prefix).padStart(2, '0')}-${slugBase}-${suffix}.md`;
    suffix += 1;
  }

  const frontmatter = [
    '---',
    `title: ${yamlString(title)}`,
    `alt: ${yamlString(alt)}`,
    `cloudinaryPublicId: ${yamlString(publicId)}`,
    `featured: ${featured ? 'true' : 'false'}`,
    ...(category ? [`category: ${yamlString(category)}`] : []),
    ...(requestedOrientation ? [`orientation: ${yamlString(requestedOrientation)}`] : []),
    ...(location ? [`location: ${yamlString(location)}`] : []),
    ...(shotAt ? [`shotAt: ${yamlString(shotAt)}`] : []),
    `order: ${order}`,
    '---',
    ''
  ].join('\n');

  const targetPath = path.join(photosDir, filename);
  await fs.writeFile(targetPath, frontmatter, 'utf8');

  console.log(`Created ${path.relative(process.cwd(), targetPath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
