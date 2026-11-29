// secret-config.js — 送るページ（secret.html）に出してよい欄（説明の正本は game-relay の client/secret/secret-config.js）
window.SECRET_APP = {
  app: 'stock-defense',
  name: '電脳都市',
  fields: [
    { k: 'data-repo', label: '記録を置くリポジトリ', kind: 'repo', ls: 'stock-defense-data-repo', placeholder: '例: yourname/stock-defense-records（URL を貼っても可）' },
    { k: 'github-pat', label: 'トークン', kind: 'secret', ls: 'stock-defense-github-pat', placeholder: 'github_pat_…', keyUrl: 'https://github.com/settings/personal-access-tokens/new?name=stock-defense' },
  ],
};
