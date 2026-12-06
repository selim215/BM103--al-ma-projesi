import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MENU_SOURCE_URL = 'https://mediko.gazi.edu.tr/view/page/20412/yemek-listesi';
const MENU_CACHE_TTL_MS = 1000 * 60 * 60 * 3; // Re-check live source at least every 3h or on new Istanbul day

const TR_MONTHS: Record<string, number> = {
  ocak: 1,
  şubat: 2,
  subat: 2,
  mart: 3,
  nisan: 4,
  mayıs: 5,
  mayis: 5,
  haziran: 6,
  temmuz: 7,
  ağustos: 8,
  agustos: 8,
  eylül: 9,
  eylul: 9,
  ekim: 10,
  kasım: 11,
  kasim: 11,
  aralık: 12,
  aralik: 12,
};

interface ParsedMenuDay {
  dateIso: string;
  displayDate: string;
  soup: string;
  mainDish: string;
  vegetarianDish: string;
  sideDish: string;
  extraItem: string;
  calories: string;
}

interface MenuCacheRecord {
  istanbulDayIso: string;
  fetchedAtMs: number;
  checkedAtIso: string;
  menus: ParsedMenuDay[];
}

let cachedMenu: MenuCacheRecord | null = null;

function getIstanbulNowParts() {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
  });
  const parts = fmt.formatToParts(now);
  const year = parts.find((p) => p.type === 'year')?.value || '2026';
  const month = parts.find((p) => p.type === 'month')?.value || '11';
  const day = parts.find((p) => p.type === 'day')?.value || '24';
  const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
  const todayIso = `${year}-${month}-${day}`;

  const displayFmt = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
  });

  return {
    todayIso,
    todayDisplay: displayFmt.format(now),
    isWeekend: weekday === 'Sat' || weekday === 'Sun',
  };
}

function decodeHtmlEntities(input: string): string {
  const named: Record<string, string> = {
    '&uuml;': 'ü',
    '&Uuml;': 'Ü',
    '&ouml;': 'ö',
    '&Ouml;': 'Ö',
    '&ccedil;': 'ç',
    '&Ccedil;': 'Ç',
    '&nbsp;': ' ',
    '&amp;': '&',
    '&rsquo;': "'",
    '&lsquo;': "'",
    '&rdquo;': '"',
    '&ldquo;': '"',
    '&quot;': '"',
    '&ndash;': '–',
    '&mdash;': '—',
  };

  return input
    .replace(/&#(\d+);/g, (_, num: string) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCharCode(parseInt(hex, 16))
    )
    .replace(/&[a-zA-Z0-9#]+;/g, (match) => named[match] ?? ' ');
}

function parseTurkishDateToIso(dateCell: string): string | null {
  const match = dateCell
    .trim()
    .match(/^(\d{1,2})\s+([a-zA-ZçğıöşüÇĞİÖŞÜ]+)\s+(\d{4})/);
  if (!match) return null;
  const dayNum = parseInt(match[1], 10);
  const monthName = match[2].toLocaleLowerCase('tr-TR');
  const yearNum = parseInt(match[3], 10);
  const monthNum = TR_MONTHS[monthName];
  if (!monthNum || isNaN(dayNum) || isNaN(yearNum)) return null;
  return `${yearNum}-${String(monthNum).padStart(2, '0')}-${String(
    dayNum
  ).padStart(2, '0')}`;
}

function stripVegetarianMarker(raw: string): string {
  return raw.replace(/^\*\s*/, '').trim();
}

function formatCalories(raw: string): string {
  const digits = raw.match(/\d{3,4}/);
  return digits ? `${digits[0]} kcal` : raw.replace(/^Kalori:\s*/i, '').trim();
}

function parseGaziMenuHtml(html: string): ParsedMenuDay[] {
  const cleanHtml = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');

  const tables = [...cleanHtml.matchAll(/<table[^>]*>[\s\S]*?<\/table>/gi)];
  const menuTable =
    tables.find((t) => /Kalori/i.test(t[0])) ||
    tables.find((t) => /\d{4}\s+(?:Pazartesi|Salı|Çarşamba|Perşembe|Cuma)/i.test(t[0]));
  if (!menuTable) return [];

  const rows = [...menuTable[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map(
    (r) =>
      [...r[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((cell) =>
        decodeHtmlEntities(cell[1].replace(/<[^>]+>/g, ' '))
          .replace(/\s+/g, ' ')
          .trim()
      )
  );

  const parsed: ParsedMenuDay[] = [];

  for (let i = 0; i < rows.length; i++) {
    const headerRow = rows[i];
    if (!headerRow || headerRow.length === 0) continue;

    const colIsos = headerRow.map((cell) => parseTurkishDateToIso(cell));
    if (!colIsos.some(Boolean)) continue;

    // Next 6 rows belong to the 5 weekday columns
    const soupRow = rows[i + 1] || [];
    const mainRow = rows[i + 2] || [];
    const vegRow = rows[i + 3] || [];
    const sideRow = rows[i + 4] || [];
    const extraRow = rows[i + 5] || [];
    const calRow = rows[i + 6] || [];

    for (let col = 0; col < colIsos.length; col++) {
      const dateIso = colIsos[col];
      if (!dateIso) continue;

      const soup = (soupRow[col] || '').trim();
      const mainDish = (mainRow[col] || '').trim();
      const vegetarianDish = stripVegetarianMarker(vegRow[col] || '');
      const sideDish = (sideRow[col] || '').trim();
      const extraItem = (extraRow[col] || '').trim();
      const calories = formatCalories(calRow[col] || '');

      if (!soup && !mainDish) continue;

      parsed.push({
        dateIso,
        displayDate: headerRow[col],
        soup,
        mainDish,
        vegetarianDish,
        sideDish,
        extraItem,
        calories,
      });
    }

    i += 6;
  }

  return parsed.sort((a, b) => a.dateIso.localeCompare(b.dateIso));
}

async function fetchLiveGaziMenus(forceRefresh: boolean): Promise<{
  menus: ParsedMenuDay[];
  checkedAt: string;
  liveFetched: boolean;
}> {
  const { todayIso } = getIstanbulNowParts();

  if (
    !forceRefresh &&
    cachedMenu &&
    cachedMenu.istanbulDayIso === todayIso &&
    Date.now() - cachedMenu.fetchedAtMs < MENU_CACHE_TTL_MS &&
    cachedMenu.menus.length > 0
  ) {
    return {
      menus: cachedMenu.menus,
      checkedAt: cachedMenu.checkedAtIso,
      liveFetched: true,
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch(MENU_SOURCE_URL, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'GaziDersProgramiYardimcisi/1.0',
        Accept: 'text/html,application/xhtml+xml',
      },
    });
    if (!response.ok) {
      throw new Error(`Mediko HTTP ${response.status}`);
    }
    const html = await response.text();
    const menus = parseGaziMenuHtml(html);
    if (menus.length === 0) {
      throw new Error('Menu tablosu parse edilemedi');
    }

    const checkedAtIso = new Date().toISOString();
    cachedMenu = {
      istanbulDayIso: todayIso,
      fetchedAtMs: Date.now(),
      checkedAtIso,
      menus,
    };

    return {
      menus,
      checkedAt: checkedAtIso,
      liveFetched: true,
    };
  } finally {
    clearTimeout(timeout);
  }
}

const R2_UPSTREAM_BASE = 'https://pub-34ccf8649c48499cbcaf42ccaaa60caa.r2.dev';
const r2SmallAssetCache = new Map<
  string,
  { contentType: string; body: Buffer; cachedAt: number }
>();
const R2_CACHE_TTL_MS = 1000 * 60 * 60 * 6;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.get('/api/r2/:fileName', async (req, res) => {
    const rawName = String(req.params.fileName || '').trim();
    if (
      !rawName ||
      rawName.includes('..') ||
      rawName.includes('/') ||
      rawName.includes('\\') ||
      !/^[\p{L}\p{N}._ ()-]+\.(?:pdf|png|jpe?g|webp)$/iu.test(rawName)
    ) {
      res.status(400).send('Invalid asset name');
      return;
    }

    const cached = r2SmallAssetCache.get(rawName);
    if (cached && Date.now() - cached.cachedAt < R2_CACHE_TTL_MS) {
      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.send(cached.body);
      return;
    }

    try {
      const upstreamUrl = `${R2_UPSTREAM_BASE}/${encodeURIComponent(rawName)}`;
      const upstream = await fetch(upstreamUrl, {
        headers: {
          'User-Agent': 'SinavYoldasimProxy/1.0',
        },
      });
      if (!upstream.ok) {
        res.status(upstream.status).send('Asset not found');
        return;
      }

      const contentType =
        upstream.headers.get('content-type') || 'application/octet-stream';
      const arrayBuf = await upstream.arrayBuffer();
      const buffer = Buffer.from(arrayBuf);

      if (buffer.byteLength <= 2 * 1024 * 1024) {
        r2SmallAssetCache.set(rawName, {
          contentType,
          body: buffer,
          cachedAt: Date.now(),
        });
      }

      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Length', String(buffer.byteLength));
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.send(buffer);
    } catch {
      res.status(502).send('Upstream asset fetch failed');
    }
  });

  app.get('/api/gazi-menu', async (req, res) => {
    const { todayIso, todayDisplay, isWeekend } = getIstanbulNowParts();
    const forceRefresh = req.query.refresh === '1';

    try {
      const { menus, checkedAt, liveFetched } = await fetchLiveGaziMenus(forceRefresh);
      const todayMenu = menus.find((m) => m.dateIso === todayIso) || null;
      const upcomingMenus = menus.filter((m) => m.dateIso >= todayIso).slice(0, 5);
      const nextMenu = menus.find((m) => m.dateIso > todayIso) || null;

      res.json({
        todayIso,
        todayDisplay,
        isWeekend,
        checkedAt,
        sourceUrl: MENU_SOURCE_URL,
        liveFetched,
        todayMenu,
        nextMenu,
        upcomingMenus,
      });
    } catch {
      if (cachedMenu && cachedMenu.menus.length > 0) {
        const menus = cachedMenu.menus;
        res.json({
          todayIso,
          todayDisplay,
          isWeekend,
          checkedAt: cachedMenu.checkedAtIso,
          sourceUrl: MENU_SOURCE_URL,
          liveFetched: false,
          todayMenu: menus.find((m) => m.dateIso === todayIso) || null,
          nextMenu: menus.find((m) => m.dateIso > todayIso) || null,
          upcomingMenus: menus.filter((m) => m.dateIso >= todayIso).slice(0, 5),
        });
        return;
      }

      res.status(503).json({
        todayIso,
        todayDisplay,
        isWeekend,
        checkedAt: new Date().toISOString(),
        sourceUrl: MENU_SOURCE_URL,
        liveFetched: false,
        todayMenu: null,
        nextMenu: null,
        upcomingMenus: [],
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
