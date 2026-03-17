# プロジェクトルール

詳細なコーディング/テスト/運用ルールは `.claude/rules/` 配下の各ファイルを参照してください。

## アーキテクチャ概要

| レイヤー | パス | 役割 |
| --- | --- | --- |
| コアロジック | `src/calculator.js` | 純粋関数、副作用なし |
| APIレイヤー | `src/api/` | ExpressルーターによるREST API |
| Webサーバー | `src/server.js` | Express本体、静的ファイル配信 |
| フロントエンド | `public/` | Vanilla JS静的ファイル |
| CLI | `src/index.js` | コマンドラインインターフェース |

## rules/ 適用範囲

| パス | ルールファイル |
| --- | --- |
| `src/**/*` | `.claude/rules/code-style.md` |
| `src/api/**/*` | `.claude/rules/api.md`（code-style.mdと併用） |
| `test/**/*` | `.claude/rules/testing.md` |
| `public/**/*` | `.claude/rules/frontend.md` |
| (全体) | `.claude/rules/commands.md` |
| (全体) | `.claude/rules/change-summary.md` |

## ワークフロー

- ブランチ名は `feature/xxx` または `fix/xxx` の形式にする
- 実装完了後、`CHANGE_SUMMARY.md` を生成してコミットメッセージ/PR説明に使う（`.claude/rules/change-summary.md` 参照）

## Pull Request 作成手順

```bash
# 1. 変更サマリーを生成
# Claude Code に「変更サマリーを作って」と依頼 → CHANGE_SUMMARY.md が生成される

# 2. PR 説明文スクリプトを実行（git log / diff を自動収集）
./scripts/generate-pr-description.sh

# 3. GitHub CLI で PR 作成
gh pr create --body-file pr-description.md
```

> 各コマンドの詳細は `.claude/rules/commands.md` を参照してください。
