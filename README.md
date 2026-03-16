# Calc App

シンプルなCLI計算機アプリです。Claude Codeのルール検証用に作成しました。

## プロジェクト概要

- **言語**: JavaScript (Node.js)
- **機能**: 四則演算（+, -, *, /）の計算
- **テスト**: Jestを使用
- **目的**: Claude CodeのCLAUDE.mdとrules/の動作検証

## インストール

```bash
cd calc-app
npm install
```

## 使用方法

### 計算実行
```bash
npm start <数値1> <演算子> <数値2>
```

例:
```bash
npm start 10 + 5    # 結果: 15
npm start 10 / 0    # エラー: Division by zero
```

### テスト実行
```bash
npm test
```

## Claude Codeのルール設定

このプロジェクトでは、Claude Codeのルールを検証するために以下のファイルを作成しています。

### CLAUDE.md（全体ルール）
プロジェクト全体に適用される基本ルール：
- インデントは2スペース
- import/export構文を使う（requireは使わない）
- コミット前に `npm test` を実行
- ブランチ名は `feature/xxx` または `fix/xxx` の形式

### .claude/rules/（限定ルール）
特定のフォルダにだけ適用されるルール：

#### code-style.md（src/フォルダ専用）
```yaml
---
paths:
  - "src/**/*"
---
```
- インデントは2スペース
- 関数名はcamelCase
- 変数名は意味のあるもの
- コメントは英語

#### testing.md（test/フォルダ専用）
```yaml
---
paths:
  - "test/**/*"
---
```
- Jestを使用
- describe/it構造
- 各テストケースは独立
- エッジケースをテスト

#### commands.md（コマンドガイド）
- 実行: `npm start`
- テスト: `npm test`

## ルールの動作検証

### 検証方法
1. VS CodeでClaude Codeを起動（コマンドパレット: "Claude Code: Start Session"）
2. チャットでタスクを依頼
3. 生成されたコードがルール通りか確認

### 例: 検証タスク
- 「べき乗関数を追加してください」
  - CLAUDE.md: 2スペースインデント
  - code-style.md: camelCase関数名
- 「べき乗のテストを追加してください」
  - testing.md: Jest + describe/it構造

### ルールの違い
- **CLAUDE.md**: 常に読み込まれ、すべてのタスクに適用
- **rules/**: `paths:` で指定したファイル編集時だけ適用
- **効果**: トークン節約、Agent Teamで効率化

## ファイル構造

```
calc-app/
├── CLAUDE.md                    # 全体ルール
├── .claude/rules/
│   ├── code-style.md           # src/専用ルール
│   ├── testing.md              # test/専用ルール
│   └── commands.md             # コマンドガイド
├── src/
│   ├── calculator.js           # 計算関数
│   └── index.js                # CLIメイン
├── test/
│   └── calculator.test.js      # テスト
└── package.json                # npm設定
```

## 学びポイント

- CLAUDE.md: プロジェクト全体の統一ルール
- rules/: フォルダごとの専門ルール
- paths: 適用範囲を限定して効率化
- Agent Team: 複数エージェントで並列作業

このプロジェクトでClaude Codeのルールシステムを理解しましょう！