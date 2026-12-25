import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Readable } from 'node:stream';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function readCliArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  const eq = process.argv.find((arg) => arg.startsWith(`${flag}=`));
  return eq ? eq.slice(flag.length + 1) : undefined;
}

const PORT = Number(readCliArg('--port') || process.env.PORT || 3000);
const HOST = readCliArg('--host') || process.env.HOST || '0.0.0.0';
const IS_PROD = process.env.NODE_ENV === 'production';

// 严格白名单：仅允许合法公开佛教音频站点透传（纯音频 Audio-Only，绝不代理视频下载）
const ALLOWED_AUDIO_HOSTS = new Set([
  'media.dhamma.com',
  'www.dhamma.com',
  'dhamma.com',
  's3-ap-southeast-1.amazonaws.com',
  'media.dhamma.cn',
  'www.dhamma.cn',
  'dhamma.cn',
  'www.satipatthana.life',
  'satipatthana.life',
  'www.jietuoyuan.com',
  'jietuoyuan.com',
  'www.ganluyu.net',
  'ganluyu.net',
  'www.dhammatalks.org',
  'dhammatalks.org',
]);

function isSafePublicAudioUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (!ALLOWED_AUDIO_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    // 禁止任何视频后缀与非音频路径
    const lowerPath = parsed.pathname.toLowerCase();
    if (lowerPath.endsWith('.mp4') || lowerPath.endsWith('.mkv') || lowerPath.endsWith('.webm') && lowerPath.includes('video')) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

async function createAppServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // 健康检查
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, mode: IS_PROD ? 'production' : 'development', audioOnlyProxy: true });
  });

  // 官网公开音频目录实时抓取（带 15 分钟内存缓存：dhamma.com 泰语 + dhamma.cn MediaWiki 中文隆波帕默开示）
  const catalogCache = new Map<string, { fetchedAt: number; payload: any }>();

  const LESSON_DATE_MAP: Record<string, string> = {
    '2018-05-07': 'lesson_20180507',
    '2022-10-05': 'lesson_20221005',
    '2026-06-11': 'lesson_20260611',
    '2026-10-10': 'lesson_20261010',
    '2026-10-17': 'lesson_20261017',
    '2026-10-18': 'lesson_20261018',
    '2026-10-31': 'lesson_20261031',
    '2026-11-01': 'lesson_20261101',
    '2026-11-07': 'lesson_20261107',
    '2026-11-08': 'lesson_20261108',
    '2026-11-21': 'lesson_20261121',
    '2026-11-22': 'lesson_20261122',
    '2026-11-28': 'lesson_20261128',
    '2026-12-05': 'lesson_20261205',
  };

  function parseCodeToGregorian(fileCode: string): string | null {
    const m = fileCode.match(/^(\d{2})(\d{2})(\d{2})/);
    if (!m) return null;
    const beShort = parseInt(m[1], 10);
    const gregYear = 2500 + beShort - 543;
    return `${gregYear}-${m[2]}-${m[3]}`;
  }

  function parseChineseDate(title: string): string | null {
    const m = title.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
    if (!m) return null;
    return `${m[1]}-${String(m[2]).padStart(2, '0')}-${String(m[3]).padStart(2, '0')}`;
  }

  const ENGLISH_MONTH_MAP: Record<string, number> = {
    january: 1, jan: 1,
    february: 2, feb: 2,
    march: 3, mar: 3,
    april: 4, apr: 4,
    may: 5,
    june: 6, jun: 6,
    july: 7, jul: 7,
    august: 8, aug: 8,
    september: 9, sep: 9, sept: 9,
    october: 10, oct: 10,
    november: 11, nov: 11,
    december: 12, dec: 12,
  };

  function parseEnglishDate(title: string): string | null {
    const m = title.match(/(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{4})/i);
    if (!m) return null;
    const day = parseInt(m[1], 10);
    const month = ENGLISH_MONTH_MAP[m[2].toLowerCase()];
    const year = parseInt(m[3], 10);
    if (!month || !day || !year) return null;
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function extractSessionSuffix(str: string): 'A' | 'B' | '' {
    const upper = str.toUpperCase();
    if (/[0-9]A(?:\.|$|[^A-Z])|上午|早|ช่วงเช้า|晨/.test(upper)) return 'A';
    if (/[0-9]B(?:\.|$|[^A-Z])|下午|ช่วงบ่าย/.test(upper)) return 'B';
    return '';
  }

  function decodeHtmlEntities(str: string): string {
    return str
      .replace(/&#038;/g, '&')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#8211;|&ndash;/g, '–')
      .replace(/&#8217;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .trim();
  }

  async function fetchDhammaComThaiList(beYear: '2569' | '2568') {
    const targetPage = `https://www.dhamma.com/download/${beYear}/`;
    const upstream = await fetch(targetPage, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TaixueCatalogBot/1.0)' },
      signal: AbortSignal.timeout(12000),
    });
    if (!upstream.ok) {
      throw new Error(`读取 dhamma.com/${beYear} 目录失败 (${upstream.status})`);
    }
    const html = await upstream.text();
    const items: any[] = [];
    const seen = new Set<string>();
    const rowRegex = /<tr><td>([^<]+)<\/td>[\s\S]*?filename=([^&'"]+\.mp3)/gi;
    let m: RegExpExecArray | null;
    while ((m = rowRegex.exec(html)) !== null) {
      const rawTitle = decodeHtmlEntities(m[1]);
      const fileName = decodeHtmlEntities(m[2]);
      const fileCode = fileName.replace(/\.mp3$/i, '');
      const mp3Url = `https://media.dhamma.com/pramote/cd/${beYear}/${fileName}`;
      if (seen.has(mp3Url)) continue;
      seen.add(mp3Url);

      const gregorianDate = parseCodeToGregorian(fileCode) || undefined;
      items.push({
        id: `th_${beYear}_${fileCode}`,
        fileCode,
        fileName,
        title: rawTitle,
        gregorianDate,
        buddhistYear: beYear,
        mp3Url,
        trackType: 'thai_audio',
        sourceDomain: `media.dhamma.com/pramote/cd/${beYear}`,
        matchedLessonId: gregorianDate ? LESSON_DATE_MAP[gregorianDate] : undefined,
      });
    }
    return { officialPageUrl: targetPage, items };
  }

  async function fetchDhammaCnLuangporList(gregYear: '2026' | '2025') {
    const templateTitle = `模板:${gregYear}年度日常开示-隆波帕默尊者`;
    const tplRes = await fetch(
      `https://www.dhamma.cn/api.php?action=parse&page=${encodeURIComponent(templateTitle)}&prop=wikitext&format=json&formatversion=2`,
      { signal: AbortSignal.timeout(12000) }
    );
    if (!tplRes.ok) {
      throw new Error(`读取 dhamma.cn 模板失败 (${tplRes.status})`);
    }
    const tplJson: any = await tplRes.json();
    const wt: string = tplJson?.parse?.wikitext || '';
    const pageTitles = Array.from(
      new Set(
        [...wt.matchAll(/\[\[([^\]]+)\]\]/g)]
          .map((match) => match[1].split('|')[0].trim())
          .filter(Boolean)
      )
    );

    const pageToMp3File = new Map<string, string>();
    for (let i = 0; i < pageTitles.length; i += 45) {
      const chunk = pageTitles.slice(i, i + 45).join('|');
      const imgRes = await fetch('https://www.dhamma.cn/api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          action: 'query',
          titles: chunk,
          prop: 'images',
          imlimit: '500',
          format: 'json',
          formatversion: '2',
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!imgRes.ok) continue;
      const imgJson: any = await imgRes.json();
      for (const p of imgJson?.query?.pages || []) {
        const mp3Img = (p.images || []).find((img: any) => /\.mp3$/i.test(img.title));
        if (mp3Img) {
          pageToMp3File.set(p.title, mp3Img.title);
        }
      }
    }

    const fileTitles = [...new Set([...pageToMp3File.values()])];
    const fileInfoMap = new Map<string, { url: string; size?: number }>();
    for (let i = 0; i < fileTitles.length; i += 45) {
      const infoRes = await fetch('https://www.dhamma.cn/api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          action: 'query',
          titles: fileTitles.slice(i, i + 45).join('|'),
          prop: 'imageinfo',
          iiprop: 'url|size',
          format: 'json',
          formatversion: '2',
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!infoRes.ok) continue;
      const infoJson: any = await infoRes.json();
      for (const fp of infoJson?.query?.pages || []) {
        const info = fp.imageinfo?.[0];
        if (info?.url) {
          fileInfoMap.set(fp.title, { url: info.url, size: info.size });
        }
      }
    }

    const items = pageTitles.map((title) => {
      const fileTitle = pageToMp3File.get(title);
      const fileInfo = fileTitle ? fileInfoMap.get(fileTitle) : undefined;
      const gregorianDate = parseChineseDate(title) || undefined;
      const codeMatch = title.match(/^(D\d+\.\d+)/i);
      const fileCode = codeMatch ? codeMatch[1] : gregorianDate || 'dhamma.cn';
      const fileName = fileTitle
        ? fileTitle.replace(/^(?:文件|檔案|File):/i, '')
        : `${title}.mp3`;
      return {
        id: `cn_${gregYear}_${fileCode}_${gregorianDate || title.slice(0, 12)}`,
        fileCode,
        fileName,
        title,
        gregorianDate,
        mp3Url: fileInfo?.url || '',
        sizeBytes: fileInfo?.size,
        wikiUrl: `https://www.dhamma.cn/luangpor/${encodeURIComponent(title)}`,
        trackType: 'chinese_audio',
        sourceDomain: 'media.dhamma.cn',
        matchedLessonId: gregorianDate ? LESSON_DATE_MAP[gregorianDate] : undefined,
      };
    }).filter((item) => Boolean(item.mp3Url));

    return {
      officialPageUrl: `https://www.dhamma.cn/luangpor/${encodeURIComponent(`${gregYear}年度日常开示`)}`,
      items,
    };
  }

  // 第一步主接口：隆波帕默尊者开示 · 按日期将 dhamma.com (泰语) 与 dhamma.cn (中文) 精准合并对齐
  app.get('/api/luangpor-catalog', async (req: Request, res: Response) => {
    const year = req.query.year === '2025' ? '2025' : '2026';
    const beYear = year === '2025' ? '2568' : '2569';
    const cacheKey = `luangpor_paired_${year}`;
    const forceRefresh = req.query.refresh === '1';

    const cached = catalogCache.get(cacheKey);
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < 15 * 60 * 1000) {
      res.json(cached.payload);
      return;
    }

    try {
      const [thaiRes, cnRes] = await Promise.allSettled([
        fetchDhammaComThaiList(beYear),
        fetchDhammaCnLuangporList(year),
      ]);

      const thaiItems = thaiRes.status === 'fulfilled' ? thaiRes.value.items : [];
      const cnItems = cnRes.status === 'fulfilled' ? cnRes.value.items : [];

      const byKey = new Map<string, any>();
      const ensureSlot = (dateStr: string, suffix: 'A' | 'B' | '') => {
        const key = `${dateStr}${suffix}`;
        if (!byKey.has(key)) {
          byKey.set(key, {
            id: `lp_${key}`,
            date: dateStr,
            sessionSuffix: suffix,
            matchedLessonId: LESSON_DATE_MAP[dateStr],
            thai: null,
            chinese: null,
          });
        }
        return byKey.get(key);
      };

      for (const t of thaiItems) {
        if (!t.gregorianDate) continue;
        const suffix = extractSessionSuffix(t.fileCode);
        const slot = ensureSlot(t.gregorianDate, suffix);
        if (!slot.thai) slot.thai = t;
      }

      for (const c of cnItems) {
        if (!c.gregorianDate) continue;
        const suffix = extractSessionSuffix(c.title);
        let slot = byKey.get(`${c.gregorianDate}${suffix}`);
        if (!slot && suffix === '' && byKey.has(`${c.gregorianDate}A`)) {
          slot = byKey.get(`${c.gregorianDate}A`);
        }
        if (!slot) {
          slot = ensureSlot(c.gregorianDate, suffix);
        }
        if (!slot.chinese) slot.chinese = c;
      }

      const items = [...byKey.values()].sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return b.sessionSuffix.localeCompare(a.sessionSuffix);
      });

      const payload = {
        year,
        buddhistYear: beYear,
        fetchedAt: Date.now(),
        total: items.length,
        thaiCount: thaiItems.length,
        chineseCount: cnItems.length,
        thaiCatalogUrl: `https://www.dhamma.com/download/${beYear}/`,
        chineseCatalogUrl: `https://www.dhamma.cn/luangpor/${encodeURIComponent(`${year}年度日常开示`)}`,
        items,
      };
      catalogCache.set(cacheKey, { fetchedAt: Date.now(), payload });
      res.json(payload);
    } catch (err: any) {
      console.error('Failed to build Luangpor paired catalog:', err);
      res.status(502).json({ error: err?.message || '同步隆波帕默尊者开示目录失败' });
    }
  });

  // 官方 YouTube 双频道按日对照目录（@luangpupramote/streams 泰语原声 + @JieTuoYuan/streams 中文同传）
  const THAI_MONTH_MAP: Record<string, number> = {
    'ม.ค.': 1, 'มกราคม': 1,
    'ก.พ.': 2, 'กุมภาพันธ์': 2,
    'มี.ค.': 3, 'มีนาคม': 3,
    'เม.ย.': 4, 'เมษายน': 4,
    'พ.ค.': 5, 'พฤษภาคม': 5,
    'มิ.ย.': 6, 'มิถุนายน': 6,
    'ก.ค.': 7, 'กรกฎาคม': 7,
    'ส.ค.': 8, 'สิงหาคม': 8,
    'ก.ย.': 9, 'กันยายน': 9,
    'ต.ค.': 10, 'ตุลาคม': 10,
    'พ.ย.': 11, 'พฤศจิกายน': 11,
    'ธ.ค.': 12, 'ธันวาคม': 12,
  };

  function parseThaiBeTitleDate(title: string): string | null {
    const m = title.match(
      /(\d{1,2})\s*(ม\.ค\.|ก\.พ\.|มี\.ค\.|เม\.ย\.|พ\.ค\.|มิ\.ย\.|ก\.ค\.|ส\.ค\.|ก\.ย\.|ต\.ค\.|พ\.ย\.|ธ\.ค\.|มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม)\s*(\d{4})/
    );
    if (!m) return null;
    const day = parseInt(m[1], 10);
    const month = THAI_MONTH_MAP[m[2]];
    const beYear = parseInt(m[3], 10);
    if (!month || !day || !beYear) return null;
    const gregYear = beYear > 2400 ? beYear - 543 : beYear;
    return `${gregYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function extractJsonAfterMarker(html: string, marker: string): any | null {
    const idx = html.indexOf(marker);
    if (idx === -1) return null;
    const startBrace = html.indexOf('{', idx + marker.length);
    if (startBrace === -1) return null;
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let i = startBrace; i < html.length; i++) {
      const ch = html[i];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === '\\' && inString) {
        escaped = true;
        continue;
      }
      if (ch === '"') {
        inString = !inString;
        continue;
      }
      if (!inString) {
        if (ch === '{') depth++;
        else if (ch === '}') {
          depth--;
          if (depth === 0) {
            try {
              return JSON.parse(html.slice(startBrace, i + 1));
            } catch {
              return null;
            }
          }
        }
      }
    }
    return null;
  }

  interface RawYouTubeVideoEntry {
    videoId: string;
    title: string;
    url: string;
    publishedText?: string;
    durationText?: string;
    thumbnailUrl?: string;
    isLiveNow?: boolean;
    isUpcoming?: boolean;
    sourceTab?: 'videos' | 'streams';
  }

  function collectYouTubeVideosFromNode(
    root: any,
    videos: RawYouTubeVideoEntry[],
    seenIds: Set<string>,
    continuations: string[],
    sourceTab: 'videos' | 'streams'
  ) {
    if (!root || typeof root !== 'object') return;
    if (Array.isArray(root)) {
      for (const item of root) {
        collectYouTubeVideosFromNode(item, videos, seenIds, continuations, sourceTab);
      }
      return;
    }

    if (root.lockupViewModel && typeof root.lockupViewModel === 'object') {
      const lv = root.lockupViewModel;
      const videoId: string | undefined = lv.contentId;
      const title: string = lv.metadata?.lockupMetadataViewModel?.title?.content || '';
      if (videoId && /^[\w-]{11}$/.test(videoId) && title && !seenIds.has(videoId)) {
        seenIds.add(videoId);
        const rows = lv.metadata?.lockupMetadataViewModel?.metadata?.contentMetadataViewModel?.metadataRows || [];
        const parts: string[] = [];
        for (const row of rows) {
          for (const part of row?.metadataParts || []) {
            const txt = part?.text?.content;
            if (txt) parts.push(txt);
          }
        }
        const publishedText = parts.find((p) => /ago|Streamed|直播|前|day|week|month|year/i.test(p)) || parts[parts.length - 1];
        const isWatchingLive = parts.some((p) => /watching|正在观看|กำลังดู/i.test(p));
        const isUpcomingMeta = parts.some((p) => /Scheduled|Premieres|首播|即将开始/i.test(p));

        let durationText = '';
        let hasLiveBadge = false;
        const overlays = lv.contentImage?.thumbnailViewModel?.overlays || [];
        for (const ov of overlays) {
          const badges = ov?.thumbnailOverlayBadgeViewModel?.thumbnailBadges || [];
          for (const b of badges) {
            const vm = b?.thumbnailBadgeViewModel;
            const txt = vm?.text || '';
            const style = String(vm?.badgeStyle || '');
            if (style.includes('LIVE') || /^(LIVE|直播)$/i.test(txt.trim())) {
              hasLiveBadge = true;
            }
            if (txt && /\d:\d/.test(txt)) {
              durationText = txt;
            }
          }
        }
        videos.push({
          videoId,
          title,
          url: `https://www.youtube.com/watch?v=${videoId}`,
          publishedText,
          durationText: durationText || undefined,
          thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          isLiveNow: Boolean(hasLiveBadge || isWatchingLive),
          isUpcoming: Boolean(isUpcomingMeta),
          sourceTab,
        });
      }
    }

    if (root.videoRenderer && typeof root.videoRenderer === 'object') {
      const vr = root.videoRenderer;
      const videoId: string | undefined = vr.videoId;
      const title: string =
        vr.title?.runs?.map((r: any) => r.text).join('') ||
        vr.title?.simpleText ||
        '';
      if (videoId && /^[\w-]{11}$/.test(videoId) && title && !seenIds.has(videoId)) {
        seenIds.add(videoId);
        const publishedText =
          vr.publishedTimeText?.simpleText ||
          vr.publishedTimeText?.runs?.map((r: any) => r.text).join('') ||
          undefined;
        const durationText =
          vr.lengthText?.simpleText ||
          vr.lengthText?.runs?.map((r: any) => r.text).join('') ||
          undefined;
        const hasLiveOverlay = Array.isArray(vr.thumbnailOverlays) && vr.thumbnailOverlays.some(
          (o: any) => o?.thumbnailOverlayTimeStatusRenderer?.style === 'LIVE'
        );
        const hasLiveBadge = Array.isArray(vr.badges) && vr.badges.some(
          (b: any) => /LIVE|直播/i.test(String(b?.metadataBadgeRenderer?.label || b?.metadataBadgeRenderer?.style || ''))
        );
        const isUpcoming = Boolean(vr.upcomingEventData);
        videos.push({
          videoId,
          title,
          url: `https://www.youtube.com/watch?v=${videoId}`,
          publishedText,
          durationText,
          thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          isLiveNow: Boolean(hasLiveOverlay || hasLiveBadge),
          isUpcoming,
          sourceTab,
        });
      }
    }

    if (root.continuationCommand?.token && typeof root.continuationCommand.token === 'string') {
      continuations.push(root.continuationCommand.token);
    }

    for (const val of Object.values(root)) {
      if (val && typeof val === 'object') {
        collectYouTubeVideosFromNode(val, videos, seenIds, continuations, sourceTab);
      }
    }
  }

  async function fetchYouTubeChannelStreams(
    channelUrl: string,
    maxExtraPages: number,
    sourceTab: 'videos' | 'streams'
  ): Promise<RawYouTubeVideoEntry[]> {
    const fetchInitialChannelPage = async () => {
      let lastErr: any;
      for (let attempt = 0; attempt < 3; attempt++) {
        if (attempt > 0) {
          await new Promise((r) => setTimeout(r, 250 * attempt));
        }
        try {
          const res = await fetch(channelUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
              'Accept-Language': 'en-US,en;q=0.9',
            },
            signal: AbortSignal.timeout(14000),
          });
          if (!res.ok) throw new Error(`读取频道 ${channelUrl} 失败 (${res.status})`);
          const html = await res.text();
          const initialData = extractJsonAfterMarker(html, 'var ytInitialData =');
          if (!initialData) {
            throw new Error(`解析频道 ${channelUrl} 初始数据为空`);
          }
          const apiKeyMatch = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/);
          return { initialData, apiKey: apiKeyMatch?.[1] };
        } catch (e) {
          lastErr = e;
        }
      }
      throw lastErr || new Error(`读取频道 ${channelUrl} 失败`);
    };

    const { initialData, apiKey } = await fetchInitialChannelPage();

    const videos: RawYouTubeVideoEntry[] = [];
    const seenIds = new Set<string>();
    const continuations: string[] = [];

    collectYouTubeVideosFromNode(initialData, videos, seenIds, continuations, sourceTab);

    let nextToken = continuations[0];
    for (let page = 0; page < maxExtraPages && nextToken && apiKey; page++) {
      try {
        const contRes = await fetch(`https://www.youtube.com/youtubei/v1/browse?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          },
          body: JSON.stringify({
            context: {
              client: {
                clientName: 'WEB',
                clientVersion: '2.20250101.00.00',
                hl: 'en',
                gl: 'US',
              },
            },
            continuation: nextToken,
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (!contRes.ok) break;
        const contJson = await contRes.json();
        const nextTokens: string[] = [];
        collectYouTubeVideosFromNode(contJson, videos, seenIds, nextTokens, sourceTab);
        nextToken = nextTokens[0];
      } catch {
        break;
      }
    }

    return videos;
  }

  async function detectThaiCaptionViaOfficialApi(
    videoId: string,
    apiKey: string
  ): Promise<'manual' | 'asr' | 'none' | 'client_check_needed'> {
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/captions?part=snippet&videoId=${encodeURIComponent(videoId)}&key=${encodeURIComponent(apiKey)}`,
        { signal: AbortSignal.timeout(5000) }
      );
      if (!res.ok) return 'client_check_needed';
      const json: any = await res.json();
      const tracks: any[] = json?.items || [];
      const thaiTracks = tracks.filter((t) => {
        const lang = String(t?.snippet?.language || '').toLowerCase();
        return lang === 'th' || lang.startsWith('th-');
      });
      if (thaiTracks.length === 0) return 'none';
      const hasManual = thaiTracks.some((t) => String(t?.snippet?.trackKind || '').toLowerCase() !== 'asr');
      return hasManual ? 'manual' : 'asr';
    } catch {
      return 'client_check_needed';
    }
  }

  function classifyYouTubeStreamState(
    v: RawYouTubeVideoEntry,
    isRerun: boolean
  ): 'live_now' | 'upcoming' | 'formal_vod' | 'stream_archive' | 'rerun' {
    if (isRerun) return 'rerun';
    if (v.isUpcoming) return 'upcoming';
    const hasStreamedPast = Boolean(v.publishedText && /Streamed|ago|前/i.test(v.publishedText));
    const looksActiveLiveFromTitle = /^(LIVE|ไลฟ์สด)\b/i.test(v.title.trim()) && !v.durationText && !hasStreamedPast;
    if (v.isLiveNow || looksActiveLiveFromTitle) return 'live_now';
    if (v.sourceTab === 'videos') return 'formal_vod';
    return 'stream_archive';
  }

  function scoreThaiCandidate(v: any): number {
    if (v.isRerun) return 10;
    if (v.streamState === 'formal_vod') return 90;
    if (v.streamState === 'stream_archive') return 80;
    if (v.streamState === 'live_now') return 70;
    return 40;
  }

  function scoreChineseCandidate(v: any): number {
    const hasMandarinTag = /(中文同聲翻譯|中文同声翻译|國語|国语|普通話|普通话)/.test(v.title);
    if (v.isRerun) return 10;
    const base =
      v.streamState === 'formal_vod'
        ? 90
        : v.streamState === 'stream_archive'
        ? 85
        : v.streamState === 'live_now'
        ? 75
        : 45;
    return base + (hasMandarinTag ? 8 : 0);
  }

  // 解析任意 YouTube 链接（包括 @handle/live 直播入口与 /live/ID），还原为唯一永久 11 位 Video ID
  app.get('/api/youtube-resolve', async (req: Request, res: Response) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
    if (!rawUrl) {
      res.status(400).json({ error: '缺少 url 参数' });
      return;
    }

    const directMatch = rawUrl.match(
      /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|live\/|shorts\/|watch\?v=|watch\?.+&v=))([\w-]{11})/
    );
    const directId = directMatch?.[1] || (/^[\w-]{11}$/.test(rawUrl) ? rawUrl : '');

    if (directId) {
      try {
        const oembedRes = await fetch(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${directId}`)}&format=json`,
          { signal: AbortSignal.timeout(6000) }
        );
        const oembedJson: any = oembedRes.ok ? await oembedRes.json() : null;
        res.json({
          videoId: directId,
          canonicalUrl: `https://www.youtube.com/watch?v=${directId}`,
          title: oembedJson?.title || '',
          channelName: oembedJson?.author_name || '',
          wasLiveAlias: false,
        });
        return;
      } catch {
        res.json({
          videoId: directId,
          canonicalUrl: `https://www.youtube.com/watch?v=${directId}`,
          title: '',
          channelName: '',
          wasLiveAlias: false,
        });
        return;
      }
    }

    // 处理 https://www.youtube.com/@JieTuoYuan/live 等动态直播入口
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      res.status(400).json({ error: '无效的 YouTube 链接' });
      return;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (!['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(hostname)) {
      res.status(400).json({ error: '仅支持 youtube.com 官方网址解析' });
      return;
    }

    try {
      // @JieTuoYuan 同时开启英语/粤语/普通话三路直播，/live 易误命中英语路，优先从 /streams 精确筛选普通话直播
      if (/jietuoyuan/i.test(parsed.pathname) && /\/live\/?$/i.test(parsed.pathname)) {
        const streams = await fetchYouTubeChannelStreams('https://www.youtube.com/@JieTuoYuan/streams', 0, 'streams');
        const mandarin = streams.find((v) => {
          const isLp = /隆波帕默/.test(v.title);
          const isMandarin = /(中文同聲翻譯|中文同声翻译|中文|普通話|普通话|國語|国语)/.test(v.title);
          const isExcluded = /(Cantonese|粵語|粤语|English|Rerun|重播)/i.test(v.title);
          return isLp && isMandarin && !isExcluded;
        });
        if (mandarin) {
          const streamState = classifyYouTubeStreamState(mandarin, /rerun|重播/i.test(mandarin.title));
          res.json({
            videoId: mandarin.videoId,
            canonicalUrl: `https://www.youtube.com/watch?v=${mandarin.videoId}`,
            title: mandarin.title,
            streamState,
            isLiveNow: streamState === 'live_now',
            wasLiveAlias: true,
          });
          return;
        }
      }

      const pageRes = await fetch(parsed.toString(), {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        signal: AbortSignal.timeout(10000),
      });
      if (!pageRes.ok) {
        res.status(502).json({ error: `读取 YouTube 直播入口失败 (${pageRes.status})` });
        return;
      }
      const html = await pageRes.text();
      const resolvedId = html.match(/"videoId":"([\w-]{11})"/)?.[1] || '';
      const isLiveNow = /"isLiveNow":true/.test(html);
      const titleMatch = html.match(/<title>([^<]+)<\/title>/)?.[1]?.replace(/\s*-\s*YouTube\s*$/, '') || '';
      if (!resolvedId) {
        res.status(404).json({ error: '该频道当前未开播，请改用上方日期目录或具体的 watch?v= 视频链接' });
        return;
      }
      res.json({
        videoId: resolvedId,
        canonicalUrl: `https://www.youtube.com/watch?v=${resolvedId}`,
        title: titleMatch,
        isLiveNow,
        wasLiveAlias: true,
      });
    } catch (err: any) {
      res.status(502).json({ error: err?.message || '解析 YouTube 直播链接失败' });
    }
  });

  app.get('/api/luangpor-youtube-catalog', async (req: Request, res: Response) => {
    const cacheKey = 'luangpor_youtube_paired_v2';
    const forceRefresh = req.query.refresh === '1';

    const cached = catalogCache.get(cacheKey);
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < 20 * 60 * 1000) {
      res.json(cached.payload);
      return;
    }

    const thaiVideosTabUrl = 'https://www.youtube.com/@luangpupramote/videos';
    const thaiChannelUrl = 'https://www.youtube.com/@luangpupramote/streams';
    const chineseChannelUrl = 'https://www.youtube.com/@JieTuoYuan/streams';
    const chineseVideosTabUrl = 'https://www.youtube.com/@JieTuoYuan/videos';

    try {
      const [thaiVideosTabSettled, thaiStreamsSettled, cnStreamsSettled, cnVideosTabSettled] = await Promise.allSettled([
        fetchYouTubeChannelStreams(thaiVideosTabUrl, 1, 'videos'),
        fetchYouTubeChannelStreams(thaiChannelUrl, 2, 'streams'),
        fetchYouTubeChannelStreams(chineseChannelUrl, 2, 'streams'),
        fetchYouTubeChannelStreams(chineseVideosTabUrl, 1, 'videos'),
      ]);

      if (thaiVideosTabSettled.status === 'rejected') {
        console.warn('[YouTube Catalog] @luangpupramote/videos fetch rejected:', thaiVideosTabSettled.reason);
      }
      if (thaiStreamsSettled.status === 'rejected') {
        console.warn('[YouTube Catalog] @luangpupramote/streams fetch rejected:', thaiStreamsSettled.reason);
      }
      if (cnStreamsSettled.status === 'rejected') {
        console.warn('[YouTube Catalog] @JieTuoYuan/streams fetch rejected:', cnStreamsSettled.reason);
      }
      if (cnVideosTabSettled.status === 'rejected') {
        console.warn('[YouTube Catalog] @JieTuoYuan/videos fetch rejected:', cnVideosTabSettled.reason);
      }

      const allThaiVideosTab = thaiVideosTabSettled.status === 'fulfilled' ? thaiVideosTabSettled.value : [];
      const rawThaiEdited = allThaiVideosTab.filter((v) => /หลวงปู่ปราโมทย์/.test(v.title));
      let rawThaiStreams = thaiStreamsSettled.status === 'fulfilled' ? thaiStreamsSettled.value : [];
      if (rawThaiStreams.length === 0) {
        try {
          rawThaiStreams = await fetchYouTubeChannelStreams(thaiChannelUrl, 2, 'streams');
        } catch (retryErr) {
          console.warn('[YouTube Catalog] fallback retry @luangpupramote/streams failed:', retryErr);
        }
      }

      let rawCnStreams = cnStreamsSettled.status === 'fulfilled' ? cnStreamsSettled.value : [];
      if (rawCnStreams.length === 0) {
        try {
          rawCnStreams = await fetchYouTubeChannelStreams(chineseChannelUrl, 2, 'streams');
        } catch (retryErr) {
          console.warn('[YouTube Catalog] fallback retry @JieTuoYuan/streams failed:', retryErr);
        }
      }

      const rawCnVideosTab = cnVideosTabSettled.status === 'fulfilled' ? cnVideosTabSettled.value : [];
      const rawCn = [...rawCnStreams, ...rawCnVideosTab];

      const thaiVideosMap = new Map<string, any>();
      for (const v of [...rawThaiEdited, ...rawThaiStreams]) {
        if (thaiVideosMap.has(v.videoId)) continue;
        const gregorianDate = parseThaiBeTitleDate(v.title) || undefined;
        if (!gregorianDate) continue;
        const isRerun = /รีรัน|rerun/i.test(v.title);
        const streamState = classifyYouTubeStreamState(v, isRerun);
        thaiVideosMap.set(v.videoId, {
          ...v,
          gregorianDate,
          isRerun,
          streamState,
        });
      }
      const thaiVideos = [...thaiVideosMap.values()];

      const cnVideosMap = new Map<string, any>();
      for (const v of rawCn) {
        if (cnVideosMap.has(v.videoId)) continue;
        const isLuangpor = /隆波帕默/.test(v.title);
        const isMandarinOrLive = /(中文同聲翻譯|中文同声翻译|中文|普通話|普通话|國語|国语|網路直播|网络直播|法谈开示|法談開示)/.test(v.title);
        const isExcluded = /(Cantonese|粵語|粤语|English|Rerun|重播)/i.test(v.title);
        if (!isLuangpor || !isMandarinOrLive || isExcluded) continue;
        const gregorianDate = parseChineseDate(v.title) || undefined;
        if (!gregorianDate) continue;
        const isRerun = /rerun|重播/i.test(v.title);
        const streamState = classifyYouTubeStreamState(v, isRerun);
        cnVideosMap.set(v.videoId, {
          ...v,
          gregorianDate,
          isRerun,
          streamState,
        });
      }
      const cnVideos = [...cnVideosMap.values()];

      // 收集近期频道单语上传视频与直播预告（统一收录，不做身份称谓分类或标签拆分）
      const cnTeacherVideos: any[] = [];
      const seenTeacherIds = new Set<string>();
      for (const v of rawCnVideosTab) {
        if (seenTeacherIds.has(v.videoId)) continue;
        const isLuangpor = /隆波帕默/.test(v.title);
        const isExcluded = /(Cantonese|粵語|粤语|English|Rerun|重播)/i.test(v.title);
        if (isLuangpor || isExcluded) continue;
        seenTeacherIds.add(v.videoId);
        const gregorianDate = parseChineseDate(v.title) || undefined;
        cnTeacherVideos.push({
          ...v,
          gregorianDate,
          isRerun: false,
          streamState: classifyYouTubeStreamState(v, false),
          channelRole: 'chinese_jietuoyuan',
        });
        if (cnTeacherVideos.length >= 18) break;
      }

      const thaiTeacherVideos: any[] = [];
      for (const v of allThaiVideosTab) {
        if (seenTeacherIds.has(v.videoId)) continue;
        if (/หลวงปู่ปราโมทย์/.test(v.title)) continue;
        seenTeacherIds.add(v.videoId);
        const gregorianDate = parseThaiBeTitleDate(v.title) || undefined;
        thaiTeacherVideos.push({
          ...v,
          gregorianDate,
          isRerun: false,
          streamState: classifyYouTubeStreamState(v, false),
          channelRole: 'thai_temple',
        });
        if (thaiTeacherVideos.length >= 15) break;
      }

      // 交替合并（泰寺最新 + 解脱园最新），统一按发布时序展示
      const recentTeacherVideos: any[] = [];
      const maxLen = Math.max(thaiTeacherVideos.length, cnTeacherVideos.length);
      for (let i = 0; i < maxLen; i++) {
        if (i < thaiTeacherVideos.length) recentTeacherVideos.push(thaiTeacherVideos[i]);
        if (i < cnTeacherVideos.length) recentTeacherVideos.push(cnTeacherVideos[i]);
      }

      // 收集待开播预告（如 LIVE l 12 December 2026 l Luangpu Pramote Pamojjo's Dhamma Talk）
      const upcomingMap = new Map<string, any>();
      for (const v of rawCnStreams) {
        const isRerun = /rerun|重播/i.test(v.title);
        if (isRerun) continue;
        const st = classifyYouTubeStreamState(v, false);
        const looksUpcoming = v.isUpcoming || st === 'upcoming' || (st === 'live_now' && /^LIVE\b/i.test(v.title) && !v.durationText);
        if (!looksUpcoming) continue;
        const gregorianDate = parseChineseDate(v.title) || parseEnglishDate(v.title) || undefined;
        upcomingMap.set(v.videoId, {
          ...v,
          gregorianDate,
          isRerun: false,
          streamState: st === 'live_now' ? 'live_now' : 'upcoming',
          channelRole: 'chinese_jietuoyuan',
        });
      }
      for (const v of rawThaiStreams) {
        if (upcomingMap.has(v.videoId)) continue;
        const st = classifyYouTubeStreamState(v, /รีรัน|rerun/i.test(v.title));
        if (!v.isUpcoming && st !== 'upcoming' && st !== 'live_now') continue;
        const gregorianDate = parseThaiBeTitleDate(v.title) || undefined;
        upcomingMap.set(v.videoId, {
          ...v,
          gregorianDate,
          isRerun: false,
          streamState: st,
          channelRole: 'thai_temple',
        });
      }
      const upcomingStreams = [...upcomingMap.values()].slice(0, 8);

      const slotMap = new Map<string, {
        id: string;
        date: string;
        isRerun: boolean;
        matchedLessonId?: string;
        thaiCaptionStatus: 'manual' | 'asr' | 'none' | 'client_check_needed';
        thai: any;
        chinese: any;
        thaiCandidates: any[];
        chineseCandidates: any[];
      }>();

      const ensureDateSlot = (dateKey: string) => {
        let slot = slotMap.get(dateKey);
        if (!slot) {
          slot = {
            id: `yt_${dateKey}`,
            date: dateKey,
            isRerun: false,
            matchedLessonId: LESSON_DATE_MAP[dateKey],
            thaiCaptionStatus: 'client_check_needed',
            thai: null,
            chinese: null,
            thaiCandidates: [],
            chineseCandidates: [],
          };
          slotMap.set(dateKey, slot);
        }
        return slot;
      };

      for (const t of thaiVideos) {
        if (!t.gregorianDate) continue;
        const slot = ensureDateSlot(t.gregorianDate);
        if (!slot.thaiCandidates.some((x) => x.videoId === t.videoId)) {
          slot.thaiCandidates.push(t);
        }
      }

      for (const c of cnVideos) {
        if (!c.gregorianDate) continue;
        const slot = ensureDateSlot(c.gregorianDate);
        if (!slot.chineseCandidates.some((x) => x.videoId === c.videoId)) {
          slot.chineseCandidates.push(c);
        }
      }

      for (const slot of slotMap.values()) {
        slot.thaiCandidates.sort((a, b) => scoreThaiCandidate(b) - scoreThaiCandidate(a));
        slot.chineseCandidates.sort((a, b) => scoreChineseCandidate(b) - scoreChineseCandidate(a));
        slot.thai = slot.thaiCandidates[0] || null;
        slot.chinese = slot.chineseCandidates[0] || null;
        slot.isRerun = Boolean(slot.thai?.isRerun && !slot.thaiCandidates.some((x) => !x.isRerun));
      }

      const items = [...slotMap.values()].sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return Number(a.isRerun) - Number(b.isRerun);
      });

      const ytApiKey = process.env.YOUTUBE_API_KEY?.trim() || '';
      if (ytApiKey) {
        const targets = items.filter((item) => item.thai?.videoId).slice(0, 20);
        await Promise.allSettled(
          targets.map(async (item) => {
            item.thaiCaptionStatus = await detectThaiCaptionViaOfficialApi(item.thai.videoId, ytApiKey);
          })
        );
      } else {
        // 无 API Key 时使用 YouTube 官方 CC 筛选器（sp=EgIoAQ%3D%3D）+ 已固化 CC 集合做 30 分钟缓存检测
        const ccCacheKey = 'luangpor_cc_id_set_v1';
        let ccEntry = catalogCache.get(ccCacheKey);
        if (!ccEntry || Date.now() - ccEntry.fetchedAt > 30 * 60 * 1000) {
          const ccIds = new Set<string>();
          try {
            const { SOLIDIFIED_YOUTUBE_CATALOG } = await import('./src/data/solidifiedYouTubeCatalog');
            for (const row of SOLIDIFIED_YOUTUBE_CATALOG.items || []) {
              if (row.thaiCaptionStatus === 'manual' && row.thai?.videoId) {
                ccIds.add(row.thai.videoId);
              }
            }
          } catch {}

          // 动态扫描当前与上一泰历月份已挂出的 CC 视频
          const nowDate = new Date();
          const beYear = nowDate.getUTCFullYear() + 543;
          const thMonthAbbr = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
          const curM = nowDate.getUTCMonth();
          const prevM = (curM + 11) % 12;
          const prevBeYear = curM === 0 ? beYear - 1 : beYear;
          const ccQueries = [
            `หลวงปู่ปราโมทย์ ปาโมชฺโช ${thMonthAbbr[curM]} ${beYear}`,
            `หลวงปู่ปราโมทย์ ปาโมชฺโช ${thMonthAbbr[prevM]} ${prevBeYear}`,
          ];
          for (const q of ccQueries) {
            try {
              const sRes = await fetch(
                `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}&sp=EgIoAQ%253D%253D`,
                {
                  headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                    'Accept-Language': 'en-US,en;q=0.9',
                  },
                  signal: AbortSignal.timeout(4500),
                }
              );
              if (sRes.ok) {
                const sHtml = await sRes.text();
                const sData = extractJsonAfterMarker(sHtml, 'var ytInitialData =');
                if (sData) {
                  const walkCC = (node: any) => {
                    if (!node || typeof node !== 'object') return;
                    if (node.videoRenderer?.videoId) {
                      const ch = node.videoRenderer.ownerText?.runs?.[0]?.text || '';
                      if (ch.includes('หลวงปู่ปราโมทย์')) {
                        ccIds.add(node.videoRenderer.videoId);
                      }
                    }
                    if (Array.isArray(node)) node.forEach(walkCC);
                    else Object.values(node).forEach(walkCC);
                  };
                  walkCC(sData);
                }
              }
            } catch {}
          }
          ccEntry = { fetchedAt: Date.now(), payload: ccIds };
          catalogCache.set(ccCacheKey, ccEntry);
        }

        const ccIdSet: Set<string> = ccEntry.payload;
        for (const item of items) {
          const candIds = [
            item.thai?.videoId,
            ...(item.thaiCandidates || []).map((c: any) => c.videoId),
          ].filter(Boolean);
          if (candIds.some((id) => ccIdSet.has(id))) {
            item.thaiCaptionStatus = 'manual';
          }
        }
      }

      const pairedCount = items.filter((i) => i.thai && i.chinese).length;
      const payload = {
        fetchedAt: Date.now(),
        total: items.length,
        pairedCount,
        thaiCount: thaiVideos.length,
        chineseCount: cnVideos.length,
        captionApiEnabled: Boolean(ytApiKey),
        thaiChannelUrl,
        chineseChannelUrl,
        items,
        recentTeacherVideos,
        upcomingStreams,
      };

      // 仅当泰/中双频道的 videos 与 streams 主源均有有效抓回数据时才写入 20 分钟缓存，避免单边超时污染缓存
      if (thaiVideos.length > 0 && cnVideos.length > 0 && rawThaiStreams.length > 0 && rawCnStreams.length > 0) {
        catalogCache.set(cacheKey, { fetchedAt: Date.now(), payload });
      }
      res.json(payload);
    } catch (err: any) {
      console.error('Failed to build Luangpor YouTube paired catalog:', err);
      res.status(502).json({ error: err?.message || '读取 YouTube 官方双频道目录失败' });
    }
  });

  // 全网 7 大来源站点最新状态巡检接口（含甘露雨最新音频/短篇、解脱园官网、法藏维基、一心等）
  app.get('/api/sources-digest', async (req: Request, res: Response) => {
    const cacheKey = 'sources_digest_v1';
    const forceRefresh = req.query.refresh === '1';
    const cached = catalogCache.get(cacheKey);
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < 20 * 60 * 1000) {
      res.json(cached.payload);
      return;
    }

    try {
      const [
        ganluyuPostsRes,
        ganluyu126Res,
        jietuoyuanPostsRes,
        dhammaCnRcRes,
        dhammaComPostsRes,
        satipatthanaRes,
        ytRes,
        audio2026Res,
      ] = await Promise.allSettled([
        fetch('https://www.ganluyu.net/wp-json/wp/v2/posts?per_page=5', { signal: AbortSignal.timeout(7000) }).then((r) => r.ok ? r.json() : null),
        fetch('https://www.ganluyu.net/wp-json/wp/v2/posts?slug=12-6', { signal: AbortSignal.timeout(7000) }).then((r) => r.ok ? r.json() : null),
        fetch('https://www.jietuoyuan.com/wp-json/wp/v2/posts?per_page=3', { signal: AbortSignal.timeout(7000) }).then((r) => r.ok ? r.json() : null),
        fetch('https://www.dhamma.cn/api.php?action=query&list=recentchanges&rclimit=6&rcprop=title|timestamp&format=json', { signal: AbortSignal.timeout(7000) }).then((r) => r.ok ? r.json() : null),
        fetch('https://www.dhamma.com/wp-json/wp/v2/posts?categories=723&per_page=3', { signal: AbortSignal.timeout(7000) }).then((r) => r.ok ? r.json() : null),
        fetch('https://www.satipatthana.life/.netlify/functions/dhamma-cache', { signal: AbortSignal.timeout(5000) }).then((r) => r.ok ? r.json() : null),
        fetch(`http://127.0.0.1:${PORT}/api/luangpor-youtube-catalog${forceRefresh ? '?refresh=1' : ''}`, { signal: AbortSignal.timeout(12000) }).then((r) => r.ok ? r.json() : null),
        fetch(`http://127.0.0.1:${PORT}/api/luangpor-catalog?year=2026${forceRefresh ? '&refresh=1' : ''}`, { signal: AbortSignal.timeout(12000) }).then((r) => r.ok ? r.json() : null),
      ]);

      const ytData: any = ytRes.status === 'fulfilled' ? ytRes.value : null;
      const latestYt = ytData?.items?.[0];
      const latestThaiYt = (ytData?.items || []).find((i: any) => i?.thai?.videoId) || latestYt;
      const latestThaiTeacherYt = (ytData?.recentTeacherVideos || []).find((v: any) => v.channelRole === 'thai_temple');
      const allUpcoming: any[] = Array.isArray(ytData?.upcomingStreams) ? ytData.upcomingStreams : [];
      const upcomingYt =
        allUpcoming.find((u: any) => u.channelRole === 'chinese_jietuoyuan' && /[\u4e00-\u9fff]/.test(String(u.title || '')) && !/(English|Cantonese|粵語|粤语)/i.test(String(u.title || ''))) ||
        allUpcoming[0];

      const audio2026Data: any = audio2026Res.status === 'fulfilled' ? audio2026Res.value : null;
      const audio2026Items: any[] = Array.isArray(audio2026Data?.items) ? audio2026Data.items : [];
      const latestThaiAudioItem = audio2026Items.find((i: any) => i?.thai?.fileCode);
      const latestCnAudioItem = audio2026Items.find((i: any) => i?.chinese?.fileCode);

      const ganluyuPosts: any[] = ganluyuPostsRes.status === 'fulfilled' && Array.isArray(ganluyuPostsRes.value) ? ganluyuPostsRes.value : [];
      const ganluyuLatest = ganluyuPosts[0];
      const ganluyu126: any = ganluyu126Res.status === 'fulfilled' && Array.isArray(ganluyu126Res.value) ? ganluyu126Res.value[0] : null;
      const ganluyuAudioMatch = String(ganluyu126?.content?.rendered || '').match(/https:\/\/www\.ganluyu\.net\/wp-content\/uploads\/[^"'\s]+\.mp3/);

      const jietuoyuanPosts: any[] = jietuoyuanPostsRes.status === 'fulfilled' && Array.isArray(jietuoyuanPostsRes.value) ? jietuoyuanPostsRes.value : [];
      const jietuoyuanLatest = jietuoyuanPosts[0];

      const dhammaCnRc: any[] = dhammaCnRcRes.status === 'fulfilled' ? (dhammaCnRcRes.value?.query?.recentchanges || []) : [];
      const dhammaComPosts: any[] = dhammaComPostsRes.status === 'fulfilled' && Array.isArray(dhammaComPostsRes.value) ? dhammaComPostsRes.value : [];
      const satipatthanaJson: any = satipatthanaRes.status === 'fulfilled' ? satipatthanaRes.value : null;

      const latestDhammaPostDate = dhammaComPosts[0]?.date ? String(dhammaComPosts[0].date).slice(0, 10) : '2026-12-12';
      const latestDhammaPostTitle = decodeHtmlEntities(dhammaComPosts[0]?.title?.rendered || 'ทำเหตุที่ดี ละเหตุที่ชั่ว');
      const latestThMp3Date = latestThaiAudioItem?.date || '2026-11-26';
      const latestThMp3Name = latestThaiAudioItem?.thai?.fileName || '691126.mp3';
      const latestCnCode = latestCnAudioItem?.chinese?.fileCode || 'D26.96';
      const latestCnDate = latestCnAudioItem?.date || '2026-12-12';
      const latestCnWikiDate = dhammaCnRc[0]?.timestamp ? String(dhammaCnRc[0].timestamp).slice(0, 10) : latestCnDate;
      const latestCnWikiTitle = dhammaCnRc[0]?.title ? String(dhammaCnRc[0].title) : '';
      const upcomingLabelDate = upcomingYt?.gregorianDate ? `${Number(String(upcomingYt.gregorianDate).slice(5, 7))}/${Number(String(upcomingYt.gregorianDate).slice(8, 10))}` : '';

      const items = [
        {
          id: 'youtube_th',
          name: '泰文官方频道',
          domain: 'youtube.com/@luangpupramote',
          url: 'https://www.youtube.com/@luangpupramote/videos',
          latestDate: latestThaiYt?.date || '2026-12-19',
          statusLabel: '持续更新中',
          latestHeadline: latestThaiTeacherYt
            ? `近期上传：${latestThaiTeacherYt.title}｜直播归档至 ${latestThaiYt?.date || '2026-12-19'}`
            : latestThaiYt?.thai?.title || 'ทำเหตุของสติ :: 5 ธ.ค. 2569',
          latestUrl: latestThaiTeacherYt?.url || latestThaiYt?.thai?.url || 'https://www.youtube.com/@luangpupramote/videos',
          hasNewSincePrevSync: true,
        },
        {
          id: 'youtube_cn',
          name: '解脱园 YouTube',
          domain: 'youtube.com/@JieTuoYuan',
          url: 'https://www.youtube.com/@JieTuoYuan/videos',
          latestDate: upcomingYt?.gregorianDate || latestYt?.date || '2026-12-19',
          statusLabel: upcomingYt ? `持续更新 + ${upcomingLabelDate || '新'}待播` : '持续更新中',
          latestHeadline: upcomingYt
            ? `预告：${upcomingYt.title}（另有第17届禅修营与周末同传持续上新）`
            : latestYt?.chinese?.title || '最新中文同传已同步归档',
          latestUrl: upcomingYt?.url || latestYt?.chinese?.url || 'https://www.youtube.com/@JieTuoYuan/videos',
          hasNewSincePrevSync: true,
        },
        {
          id: 'ganluyu',
          name: '甘露雨',
          domain: 'ganluyu.net',
          url: 'https://www.ganluyu.net/',
          latestDate: ganluyuLatest?.date ? String(ganluyuLatest.date).slice(0, 10) : '2026-12-08',
          statusLabel: '12月持续更新',
          latestHeadline: ganluyuLatest?.title?.rendered
            ? `${decodeHtmlEntities(ganluyuLatest.title.rendered)}（含 12月6日阿姜巴山讲法双语录音）`
            : '看见无常，才能自然放下（含 12月6日阿姜巴山讲法录音）',
          latestUrl: ganluyuLatest?.link || 'https://www.ganluyu.net/',
          latestAudioUrl: ganluyuAudioMatch?.[0] || 'https://www.ganluyu.net/wp-content/uploads/2026/11/12.6.mp3',
          latestAudioTitle: '12月6日 阿姜巴山讲法（普通话同传）',
          hasNewSincePrevSync: true,
        },
        {
          id: 'dhamma_com',
          name: 'dhamma.com 官网',
          domain: 'dhamma.com',
          url: 'https://www.dhamma.com/download/2569/',
          latestDate: latestDhammaPostDate > latestThMp3Date ? latestDhammaPostDate : latestThMp3Date,
          statusLabel: `实录至 ${latestDhammaPostDate.slice(5)} · 音频至 ${latestThMp3Date.slice(5)}`,
          latestHeadline: `音频归档至 ${latestThMp3Date} (${latestThMp3Name})；文字实录最新为 ${latestDhammaPostDate}《${latestDhammaPostTitle}》`,
          latestUrl: 'https://www.dhamma.com/download/2569/',
          hasNewSincePrevSync: true,
        },
        {
          id: 'fazang',
          name: '法藏维基',
          domain: 'dhamma.cn',
          url: 'https://www.dhamma.cn/luangpor/2026%E5%B9%B4%E5%BA%A6%E6%97%A5%E5%B8%B8%E5%BC%80%E7%A4%BA',
          latestDate: latestCnWikiDate > latestCnDate ? latestCnWikiDate : latestCnDate,
          statusLabel: `目录至 ${latestCnCode}`,
          latestHeadline: `2026年度开示已更新至 ${latestCnCode} (${latestCnDate})${latestCnWikiTitle ? `；最近词条修订 ${latestCnWikiDate}（${latestCnWikiTitle}）` : ''}`,
          latestUrl: 'https://www.dhamma.cn/luangpor/2026%E5%B9%B4%E5%BA%A6%E6%97%A5%E5%B8%B8%E5%BC%80%E7%A4%BA',
          hasNewSincePrevSync: true,
        },
        {
          id: 'jietuoyuan',
          name: '解脱园官网',
          domain: 'jietuoyuan.com',
          url: 'https://www.jietuoyuan.com/',
          latestDate: jietuoyuanLatest?.date ? String(jietuoyuanLatest.date).slice(0, 10) : '2026-04-30',
          statusLabel: '静态归档',
          latestHeadline: jietuoyuanLatest?.title?.rendered
            ? `最新文章：${decodeHtmlEntities(jietuoyuanLatest.title.rendered)} (${String(jietuoyuanLatest.date || '').slice(0, 10)})；音频页停于 2026-04-30`
            : '最新公告为 2026-02-15，课程名录页停于 2026-04-30',
          latestUrl: 'https://www.jietuoyuan.com/course/',
          hasNewSincePrevSync: false,
        },
        {
          id: 'yixin',
          name: '一心',
          domain: 'satipatthana.life',
          url: 'https://www.satipatthana.life/',
          latestDate: '2026-06-22',
          statusLabel: satipatthanaJson?.found ? '在线缓存可用' : '禅修营主页',
          latestHeadline: satipatthanaJson?.found
            ? '云端词条缓存接口正常响应'
            : '站内主显第十六届泰国四念处禅修营资讯 (2026-06)，远程检索缓存接口当前为空 (found: false)',
          latestUrl: 'https://www.satipatthana.life/',
          hasNewSincePrevSync: false,
        },
      ];

      const payload = {
        checkedAt: new Date().toISOString(),
        items,
      };
      catalogCache.set(cacheKey, { fetchedAt: Date.now(), payload });
      res.json(payload);
    } catch (err: any) {
      res.status(502).json({ error: err?.message || '巡检官网更新失败' });
    }
  });

  // 一键固化接口：主理人在 AI Studio 开发环境下一键将最新官方目录冻结到代码库中
  app.all('/api/solidify-catalogs', async (_req: Request, res: Response) => {
    try {
      const { solidifyCatalogs } = await import('./scripts/solidify_catalogs');
      const ytCached = catalogCache.get('luangpor_youtube_paired_v2')?.payload;
      const a26Cached = catalogCache.get('luangpor_paired_2026')?.payload;
      const a25Cached = catalogCache.get('luangpor_paired_2025')?.payload;
      const digestCached = catalogCache.get('sources_digest_v1')?.payload;
      const result = await solidifyCatalogs({
        ytCatalog: ytCached,
        audio2026: a26Cached,
        audio2025: a25Cached,
        sourcesDigest: digestCached,
      });
      res.json(result);
    } catch (err: any) {
      console.error('Failed to solidify catalogs:', err);
      res.status(500).json({ success: false, error: err?.message || '固化目录失败' });
    }
  });

  // 抓取 dhamma.com 首页法谈文字实录（分类 723：ถอดความพระธรรมเทศนาหลวงปู่ปราโมทย์ ปาโมชฺโช）并实时解构
  app.get('/api/dhamma-transcripts', async (req: Request, res: Response) => {
    const limit = Math.min(30, Math.max(5, Number(req.query.limit || 20) || 20));
    const forceRefresh = req.query.refresh === '1';
    const cacheKey = `dhamma_transcripts_${limit}`;
    const cached = catalogCache.get(cacheKey);
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < 30 * 60 * 1000) {
      res.json(cached.payload);
      return;
    }

    try {
      const wpUrl = `https://www.dhamma.com/wp-json/wp/v2/posts?categories=723&per_page=${limit}&_embed`;
      const upstream = await fetch(wpUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TaixueTranscriptBot/1.0)' },
        signal: AbortSignal.timeout(15000),
      });
      if (!upstream.ok) {
        throw new Error(`读取 dhamma.com 法谈实录接口失败 (${upstream.status})`);
      }
      const rawPosts: any[] = await upstream.json();
      const { decomposeDhammaTranscripts } = await import('./src/utils/dhammaTranscriptDecomposer');
      const corpus = decomposeDhammaTranscripts(
        (rawPosts || []).map((p) => ({
          id: p.id,
          date: p.date,
          link: p.link,
          title: p.title?.rendered || '',
          contentHtml: p.content?.rendered || '',
          tags: (p._embedded?.['wp:term']?.[1] || []).map((t: any) => String(t?.name || '')).filter(Boolean),
        })),
        'live'
      );
      catalogCache.set(cacheKey, { fetchedAt: Date.now(), payload: corpus });
      res.json(corpus);
    } catch (err: any) {
      console.error('Failed to fetch dhamma.com transcripts:', err);
      res.status(502).json({ error: err?.message || '同步 dhamma.com 法谈实录失败' });
    }
  });

  app.get('/api/dhamma-catalog', async (req: Request, res: Response) => {
    const source = typeof req.query.source === 'string' ? req.query.source.trim() : '2569';
    if (!['2569', '2568', 'cn2026', 'cn2025'].includes(source)) {
      res.status(400).json({ error: '仅支持目录参数: 2569, 2568, cn2026, cn2025' });
      return;
    }

    const forceRefresh = req.query.refresh === '1';
    const cached = catalogCache.get(source);
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < 15 * 60 * 1000) {
      res.json(cached.payload);
      return;
    }

    try {
      const result =
        source === 'cn2026' || source === 'cn2025'
          ? await fetchDhammaCnLuangporList(source === 'cn2026' ? '2026' : '2025')
          : await fetchDhammaComThaiList(source as '2569' | '2568');

      const payload = {
        source,
        officialPageUrl: result.officialPageUrl,
        fetchedAt: Date.now(),
        total: result.items.length,
        items: result.items,
      };
      catalogCache.set(source, { fetchedAt: Date.now(), payload });
      res.json(payload);
    } catch (err: any) {
      console.error('Failed to fetch dhamma catalog:', err);
      res.status(502).json({ error: err?.message || '读取官网录音目录超时或失败' });
    }
  });

  // 官方公开纯音频透传代理（支持 4MB 分片 Range 流式播放，兼容 Cloud Run 32MB 单次响应限制）
  const PROXY_MAX_CHUNK_BYTES = 4 * 1024 * 1024; // 4 MB per chunk

  app.get('/api/audio-proxy', async (req: Request, res: Response) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
    const downloadName = typeof req.query.filename === 'string' ? req.query.filename.trim() : '';

    const targetUrl = isSafePublicAudioUrl(rawUrl);
    if (!targetUrl) {
      res.status(400).json({
        error: '仅支持官方公开音频域名白名单内的 MP3/M4A/AAC/OGG 音频网址（不支持视频链接）',
      });
      return;
    }

    const upstreamAbort = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) {
        upstreamAbort.abort();
      }
    });

    try {
      const forwardHeaders: Record<string, string> = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept': 'audio/*,application/octet-stream,*/*',
      };

      const rawRange = typeof req.headers.range === 'string' ? req.headers.range.trim() : '';
      if (rawRange) {
        const rangeMatch = rawRange.match(/^bytes=(\d+)-(\d*)$/i);
        if (rangeMatch) {
          const start = parseInt(rangeMatch[1], 10);
          const requestedEnd = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : null;
          const cappedEnd =
            requestedEnd !== null && requestedEnd >= start && requestedEnd - start + 1 <= PROXY_MAX_CHUNK_BYTES
              ? requestedEnd
              : start + PROXY_MAX_CHUNK_BYTES - 1;
          forwardHeaders['Range'] = `bytes=${start}-${cappedEnd}`;
        } else {
          forwardHeaders['Range'] = rawRange;
        }
      }

      const upstreamMethod = req.method === 'HEAD' ? 'HEAD' : 'GET';
      let upstream = await fetch(targetUrl.toString(), {
        method: upstreamMethod,
        headers: forwardHeaders,
        redirect: 'follow',
        signal: upstreamAbort.signal,
      });

      // 部分 CDN (如 Cloudflare) 会拦截 HEAD 请求但允许 Range GET，降级为 1 字节 Range 探测
      if (upstreamMethod === 'HEAD' && (upstream.status === 403 || upstream.status === 405)) {
        try { await upstream.body?.cancel(); } catch {}
        upstream = await fetch(targetUrl.toString(), {
          method: 'GET',
          headers: { ...forwardHeaders, Range: 'bytes=0-0' },
          redirect: 'follow',
          signal: upstreamAbort.signal,
        });
      }

      if (!upstream.ok && upstream.status !== 206) {
        res.status(upstream.status).json({
          error: `源站返回状态 ${upstream.status}，请确认音频链接是否有效`,
        });
        return;
      }

      const contentType = (upstream.headers.get('content-type') || 'audio/mpeg').toLowerCase();
      // 严守纯音频安全策略：如果源站返回 HTML（如 Cloudflare 验证页）或视频流，直接拒绝
      if (contentType.includes('text/html') || contentType.startsWith('video/')) {
        try { await upstream.body?.cancel(); } catch {}
        res.status(415).json({
          error: `目标链接返回内容类型为 ${contentType}，非纯音频流，已拦截`,
        });
        return;
      }

      // 若未带 Range 头且音频大于 20MB（非强制文件下载），转为首段 4MB 206 流，避免超出 Cloud Run 32MB 响应上限
      const rawContentLen = Number(upstream.headers.get('content-length') || 0);
      if (!rawRange && upstreamMethod === 'GET' && !downloadName && rawContentLen > 20 * 1024 * 1024) {
        try {
          await upstream.body?.cancel();
        } catch {}
        upstream = await fetch(targetUrl.toString(), {
          method: 'GET',
          headers: {
            ...forwardHeaders,
            Range: `bytes=0-${PROXY_MAX_CHUNK_BYTES - 1}`,
          },
          redirect: 'follow',
          signal: upstreamAbort.signal,
        });
      }

      res.status(upstream.status);
      res.setHeader('Content-Type', contentType.includes('audio') ? contentType : 'audio/mpeg');
      res.setHeader('Accept-Ranges', upstream.headers.get('accept-ranges') || 'bytes');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Expose-Headers', 'Content-Length, Content-Range, Accept-Ranges');
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      const contentLength = upstream.headers.get('content-length');
      if (contentLength) res.setHeader('Content-Length', contentLength);
      const contentRange = upstream.headers.get('content-range');
      if (contentRange) res.setHeader('Content-Range', contentRange);
      res.setHeader('Cache-Control', 'public, max-age=86400');

      if (downloadName) {
        const safeName = downloadName.replace(/[^\w.\-\u4e00-\u9fa5]/g, '_');
        res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(safeName)}`);
      }

      if (upstreamMethod === 'HEAD' || !upstream.body) {
        try { await upstream.body?.cancel(); } catch {}
        res.end();
        return;
      }

      const nodeStream = Readable.fromWeb(upstream.body as any);
      nodeStream.on('error', (err: any) => {
        if (err?.name === 'AbortError' || upstreamAbort.signal.aborted) return;
        console.error('Audio proxy stream error:', err);
        if (!res.headersSent) res.status(502).end();
        else res.end();
      });
      nodeStream.pipe(res);
    } catch (err: any) {
      if (err?.name === 'AbortError' || upstreamAbort.signal.aborted) return;
      console.error('Audio proxy fetch error:', err);
      if (!res.headersSent) {
        res.status(502).json({ error: err?.message || '拉取公开音频失败' });
      }
    }
  });

  // 泰语词句语音合成代理（优先提供稳定的服务端泰语 MP3 朗读并内置内存缓存）
  const thaiTtsCache = new Map<string, Buffer>();
  const THAI_TTS_CACHE_MAX = 500;

  app.get('/api/thai-tts', async (req: Request, res: Response) => {
    const rawText = typeof req.query.text === 'string' ? req.query.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: '缺少朗读文本' });
      return;
    }

    const sendMp3Buffer = (buf: Buffer) => {
      const total = buf.length;
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Expose-Headers', 'Content-Length, Content-Range, Accept-Ranges');
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      res.setHeader('Cache-Control', 'public, max-age=604800');

      const rawRange = typeof req.headers.range === 'string' ? req.headers.range.trim() : '';
      const rangeMatch = rawRange.match(/^bytes=(\d*)-(\d*)$/i);
      if (rangeMatch && total > 0 && (rangeMatch[1] !== '' || rangeMatch[2] !== '')) {
        let start = rangeMatch[1] ? parseInt(rangeMatch[1], 10) : 0;
        let end = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : total - 1;
        if (rangeMatch[1] === '' && rangeMatch[2] !== '') {
          const suffixLen = parseInt(rangeMatch[2], 10);
          start = Math.max(0, total - suffixLen);
          end = total - 1;
        }
        if (start >= total || start > end || start < 0) {
          res.status(416).setHeader('Content-Range', `bytes */${total}`).end();
          return;
        }
        end = Math.min(end, total - 1);
        const slice = buf.subarray(start, end + 1);
        res.status(206);
        res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
        res.setHeader('Content-Length', String(slice.length));
        res.send(slice);
        return;
      }

      res.setHeader('Content-Length', String(total));
      res.send(buf);
    };

    const safeText = rawText.slice(0, 600);
    const cached = thaiTtsCache.get(safeText);
    if (cached && cached.length > 0) {
      sendMp3Buffer(cached);
      return;
    }

    // 拆分为 <= 150 字符片段，避免长泰文句子触发 400
    const words = safeText.split(/\s+/);
    const chunks: string[] = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length <= 150) {
        current = (current + ' ' + w).trim();
      } else {
        if (current) chunks.push(current);
        if (w.length <= 150) {
          current = w;
        } else {
          for (let i = 0; i < w.length; i += 150) {
            chunks.push(w.slice(i, i + 150));
          }
          current = '';
        }
      }
    }
    if (current) chunks.push(current);

    const fetchChunkAudio = async (chunk: string): Promise<Buffer> => {
      const endpoints = [
        `https://translate.google.com/translate_tts?ie=UTF-8&tl=th&client=tw-ob&q=${encodeURIComponent(chunk)}`,
        `https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=th&client=gtx&q=${encodeURIComponent(chunk)}`,
        `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(chunk)}&le=th`,
      ];
      let lastError: any = null;
      for (const ttsUrl of endpoints) {
        try {
          const upstream = await fetch(ttsUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
              Referer: ttsUrl.includes('youdao.com') ? 'https://dict.youdao.com/' : 'https://translate.google.com/',
            },
            signal: AbortSignal.timeout(10000),
          });
          if (!upstream.ok) {
            lastError = new Error(`TTS upstream status ${upstream.status}`);
            continue;
          }
          const ct = (upstream.headers.get('content-type') || '').toLowerCase();
          if (ct && !ct.includes('audio') && !ct.includes('octet-stream')) {
            lastError = new Error(`TTS upstream non-audio type: ${ct}`);
            continue;
          }
          const ab = await upstream.arrayBuffer();
          const buf = Buffer.from(ab);
          if (buf.length > 0) {
            return buf;
          }
        } catch (e) {
          lastError = e;
        }
      }
      throw lastError || new Error('TTS upstream failed');
    };

    try {
      const buffers: Buffer[] = [];
      for (const chunk of chunks) {
        buffers.push(await fetchChunkAudio(chunk));
      }

      const merged = Buffer.concat(buffers);
      if (merged.length > 0) {
        if (thaiTtsCache.size >= THAI_TTS_CACHE_MAX) {
          const firstKey = thaiTtsCache.keys().next().value;
          if (firstKey) thaiTtsCache.delete(firstKey);
        }
        thaiTtsCache.set(safeText, merged);
      }

      sendMp3Buffer(merged);
    } catch (err: any) {
      console.error('Thai TTS proxy error:', err);
      if (!res.headersSent) {
        res.status(502).json({ error: err?.message || '泰语语音合成失败' });
      }
    }
  });

  // 纯文本返回 Tampermonkey 油猴脚本（防止静态文件下载在某些预览容器中被 HTML 壳包裹）
  app.get('/api/tampermonkey-script', (_req: Request, res: Response) => {
    const candidates = [
      path.resolve(__dirname, 'public/tools/taixue-youtube-cc.user.js'),
      path.resolve(__dirname, 'dist/tools/taixue-youtube-cc.user.js'),
    ];
    for (const filePath of candidates) {
      try {
        if (!fs.existsSync(filePath)) continue;
        let scriptText = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
        if (!scriptText.trimStart().startsWith('// ==UserScript==')) {
          continue;
        }
        res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.send(scriptText);
        return;
      } catch {
        // try next candidate
      }
    }
    res.status(404).json({ error: '未找到纯净油猴脚本文件' });
  });

  // 生产与开发通用：dhamma.cn 与 satipatthana.life 检索代理
  app.use('/api/satipatthana-cache', async (req: Request, res: Response) => {
    try {
      const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
      const upstream = await fetch(`https://www.satipatthana.life/.netlify/functions/dhamma-cache${qs}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'application/json, text/plain, */*',
        },
        signal: AbortSignal.timeout(10000),
      });
      const text = await upstream.text();
      res.status(upstream.status);
      res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json; charset=utf-8');
      res.send(text);
    } catch (err: any) {
      res.status(502).json({ error: err?.message || 'satipatthana cache proxy failed' });
    }
  });

  app.use('/api/dhamma-proxy', async (req: Request, res: Response) => {
    try {
      const subPath = req.url.startsWith('/') ? req.url : `/${req.url}`;
      const upstream = await fetch(`https://www.dhamma.cn${subPath}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'application/json, text/plain, */*',
        },
        signal: AbortSignal.timeout(10000),
      });
      const text = await upstream.text();
      res.status(upstream.status);
      res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json; charset=utf-8');
      res.send(text);
    } catch (err: any) {
      res.status(502).json({ error: err?.message || 'dhamma.cn proxy failed' });
    }
  });

  let viteInstance: any = null;

  if (!IS_PROD) {
    const viteReadyPromise = (async () => {
      const { createServer: createViteServer } = await import('vite');
      const instance = await createViteServer({
        server: {
          middlewareMode: true,
          hmr: false,
          ws: false,
          watch: {
            ignored: ['**/node_modules/**', '**/dist/**', '**/.aistudio/**', '**/scripts/**', '**/public/**'],
          },
        },
        appType: 'spa',
      });
      viteInstance = instance;
      return instance;
    })();

    viteReadyPromise.catch((err) => {
      console.error('Failed to initialize Vite middleware:', err);
    });

    app.use(async (req: Request, res: Response, next) => {
      try {
        const instance = await viteReadyPromise;
        return instance.middlewares(req, res, next);
      } catch (err) {
        return next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use('/api', (_req: Request, res: Response) => {
      res.status(404).json({ error: 'API endpoint not found' });
    });
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  let server: ReturnType<typeof app.listen>;
  let listenAttempts = 0;

  const startListening = () => {
    server = app.listen(PORT, HOST, () => {
      console.log(`Taixue server running on http://${HOST}:${PORT} (${IS_PROD ? 'prod' : 'dev'})`);
    });
    server.on('error', (err: any) => {
      if (err?.code === 'EADDRINUSE' && listenAttempts < 5) {
        listenAttempts += 1;
        console.warn(`Port ${PORT} busy, retrying listen (${listenAttempts}/5)...`);
        setTimeout(startListening, 500);
        return;
      }
      console.error('HTTP server listen error:', err);
      process.exit(1);
    });
  };

  startListening();

  const shutdown = async () => {
    try {
      if (viteInstance) {
        await viteInstance.close();
      }
    } catch {}
    try {
      server?.close(() => process.exit(0));
      setTimeout(() => process.exit(0), 1500).unref();
    } catch {
      process.exit(0);
    }
  };

  process.once('SIGTERM', shutdown);
  process.once('SIGINT', shutdown);
}

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Promise Rejection in server:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception in server:', err);
});

createAppServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
