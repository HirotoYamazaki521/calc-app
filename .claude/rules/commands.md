# コマンドルール

## 実行コマンド
- CLI実行: `npm start <num1> <operator> <num2>`
- Webサーバー起動: `npm run start:server` → http://localhost:3000
- 開発モード（ファイル監視）: `npm run dev`

## テスト
- 全テスト実行: `npm test`
- 監視モード: `npm run test:watch`

## PRワークフロー
- PR説明文の生成: `./scripts/generate-pr-description.sh`
- PR作成: `gh pr create --body-file pr-description.md`
