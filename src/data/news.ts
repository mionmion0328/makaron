export interface NewsItem {
  id: string;
  date: string;
  category: 'お知らせ' | '更新' | 'イベント';
  title: string;
  summary: string;
}

export const newsItems: NewsItem[] = [
  {
    id: '2026-12-06-launch',
    date: '2026.12.06',
    category: 'お知らせ',
    title: '個人ブログ「まかろんの日記帳」をオープンしました',
    summary:
      'Astro と Tailwind CSS を使って、パステルカラーの個人ブログを公開しました。記事はこれからゆっくり増やしていく予定です。',
  },
  {
    id: '2026-12-04-contact',
    date: '2026.12.04',
    category: '更新',
    title: 'Contact ページのお問い合わせフォームを整えました',
    summary:
      'メッセージを送れるフォームと入力チェック機能を追加しました。ブログの感想やおすすめのカフェ情報など、お気軽にどうぞ。',
  },
  {
    id: '2026-11-28-design',
    date: '2026.11.28',
    category: '更新',
    title: 'テーマカラーを「ふんわり空色パステル」にリニューアル',
    summary:
      '丸みのあるフォントと淡いブルー・ピンクの配色を取り入れ、スマホでも PC でも読みやすいレイアウトに調整しました。',
  },
  {
    id: '2026-11-20-cafe-note',
    date: '2026.11.20',
    category: 'イベント',
    title: '冬のカフェめぐり特集を企画中です',
    summary:
      '12月〜1月にかけて、都内のほっとひと息つけるカフェや焼き菓子のお店を少しずつ記事にまとめる予定です。お楽しみに！',
  },
  {
    id: '2026-11-10-prep',
    date: '2026.11.10',
    category: 'お知らせ',
    title: 'ブログ開設に向けた準備メモを書き始めました',
    summary:
      '記事のカテゴリ分けやプロフィールページ（About）の構成を考えながら、テスト記事の執筆をスタートしました。',
  },
];
