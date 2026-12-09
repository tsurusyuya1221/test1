// サイト内リンク用。公開先のフォルダ（/test1/works/camp/）を自動で前に付ける
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path = '') => `${BASE}/${String(path).replace(/^\//, '')}`;
