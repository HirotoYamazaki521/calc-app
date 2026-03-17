# プロジェクトルール

このリポジトリの詳細なコーディング/テスト/運用ルールは、
`.claude/rules/` 配下の各ファイルを参照してください。

## ワークフロー
- ブランチ名は `feature/xxx` または `fix/xxx` の形式にする

## Pull Request作成時
実装完了後、以下の手順でPRを作成してください：

### 1. PR説明文の自動生成
```bash
# コミット履歴と変更内容を取得して説明文生成
./scripts/generate-pr-description.sh
# または手動で以下のコマンドを実行
git log --oneline origin/main..HEAD > commits.txt
git diff --stat origin/main > changes.txt
# Claude Codeに「PR説明文を生成してください」と依頼
```

### 2. GitHub CLIでのPR作成（推奨）
```bash
# 生成された説明文ファイルを使ってPR作成
gh pr create --title "Add power function" --body-file pr-description.md --label enhancement

# またはインタラクティブモード
gh pr create
```

### 3. 生成するMarkdownテンプレート
```markdown
## 概要
[機能の簡単な説明 - 1行]

## 変更内容
- [変更点1 - 具体的に]
- [変更点2 - 具体的に]

## コミット履歴
```
[ここに `git log --oneline origin/main..HEAD` の結果を貼り付け]
```

## 変更ファイル
```
[ここに `git diff --stat origin/main` の結果を貼り付け]
```

## テスト結果
- [ ] すべてのテストが通っていることを確認
- [ ] 新機能のテストを追加済み
- [ ] エッジケースをテスト済み

## 確認事項
- [ ] コードレビュー依頼済み
- [ ] ドキュメント更新済み
- [ ] 破壊的変更なし
```

### 自動化スクリプトの使用
プロジェクトルートに `scripts/generate-pr-description.sh` を配置し、PR作成前に実行してください。
> コマンドや実行手順などの運用ルールは、`.claude/rules/commands.md` を参照してください。
