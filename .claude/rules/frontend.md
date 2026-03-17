---
paths:
  - "public/**/*"
---

# フロントエンドルール

- Vanilla JS を使用する。React・Vue などのフレームワークは使わない
- API呼び出しは `fetch()` を使い、`Content-Type: application/json` ヘッダーを設定する
- グローバル変数を使わない。ロジックは IIFE またはイベントリスナー内に閉じ込める
- エラー状態はUI内に表示する。`alert()` は使わない
- レイアウトは CSS Grid または Flexbox を使用する
