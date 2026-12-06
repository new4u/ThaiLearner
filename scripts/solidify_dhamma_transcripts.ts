import fs from 'fs';
import path from 'path';
import {
  decomposeDhammaTranscripts,
  RawWordPressTranscriptPost,
} from '../src/utils/dhammaTranscriptDecomposer';

async function main() {
  const url = 'https://www.dhamma.com/wp-json/wp/v2/posts?categories=723&per_page=20&_embed';
  console.log('[Transcripts] Fetching latest 20 category-723 posts from dhamma.com...');
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TaixueTranscriptBot/1.0)' },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const json: any[] = await res.json();
  const posts: RawWordPressTranscriptPost[] = json.map((p) => ({
    id: p.id,
    date: p.date,
    link: p.link,
    title: p.title?.rendered || '',
    contentHtml: p.content?.rendered || '',
    tags: (p._embedded?.['wp:term']?.[1] || []).map((t: any) => String(t?.name || '')).filter(Boolean),
  }));

  const corpus = decomposeDhammaTranscripts(posts, 'snapshot');
  const outPath = path.join(process.cwd(), 'src', 'data', 'solidifiedDhammaTranscripts.ts');
  const ts = `// 固化 dhamma.com 官网最新 20 篇「ถอดความพระธรรมเทศนาหลวงปู่ปราโมทย์ ปาโมชฺโช」法谈文字实录解构快照
// 固化时间: ${corpus.fetchedAt}
import { DecomposedCorpus } from '../types';

export const SOLIDIFIED_DHAMMA_TRANSCRIPTS: DecomposedCorpus = ${JSON.stringify(corpus, null, 2)};
`;
  fs.writeFileSync(outPath, ts, 'utf-8');
  console.log(
    `[Transcripts] Solidified ${corpus.articleCount} articles, ${corpus.sentenceCount} sentences, ${corpus.words.length} core words, ${corpus.clusters.length} clusters, ${corpus.patterns.length} patterns, ${corpus.parables.length} parables -> ${outPath}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
