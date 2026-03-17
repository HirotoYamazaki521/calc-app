#!/bin/bash
set -e

COMMITS=$(git log --oneline origin/main..HEAD 2>/dev/null || echo "(no commits yet)")
CHANGES=$(git diff --stat origin/main 2>/dev/null || echo "(no changes yet)")

cat > pr-description.md << EOF
## 概要
[機能の簡単な説明 - 1行]

## 変更内容
- [変更点1 - 具体的に]
- [変更点2 - 具体的に]

## コミット履歴
\`\`\`
${COMMITS}
\`\`\`

## 変更ファイル
\`\`\`
${CHANGES}
\`\`\`

## テスト結果
- [ ] すべてのテストが通っていることを確認
- [ ] 新機能のテストを追加済み
- [ ] エッジケースをテスト済み

## 確認事項
- [ ] コードレビュー依頼済み
- [ ] ドキュメント更新済み
- [ ] 破壊的変更なし
EOF

echo "PR description written to pr-description.md"
echo "Run: gh pr create --body-file pr-description.md"
