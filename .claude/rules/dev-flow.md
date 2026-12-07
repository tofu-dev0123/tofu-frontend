# 開発フロー（リポジトリ固有の補足）

流れ・ラベル・ブランチ名・コミットの type は `.claude/rules/shared/issue-driven.md`、
ブランチ運用・リリースは `.claude/rules/shared/branch-flow.md` に従う（conventions が配布）。
ここには、このリポジトリ固有のことだけを書く。

## 構成（このリポジトリで手書きするもの）

| 種別   | パス                                  | 役割                                                                                                                                                                      |
| ------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| skill  | `.claude/skills/cleanup/`             | マージ後の後片付け（`/cleanup <番号>`）                                                                                                                                   |
| script | `scripts/check`                       | lint + type + prettier --check + vitest + guard-bash の判定テスト（`.claude/hooks/guard-bash.cases`）。成功時に HEAD の sha を `.claude/.last-check` に記録               |
| script | `scripts/format`                      | 編集したファイルを prettier で整形する（配布の `run-format.sh` が PostToolUse で呼ぶ）                                                                                    |
| hook   | `.claude/hooks/require-check.sh`      | 作業ブランチ（`feature/*` `fix/*` `docs/*` `refactor/*` `chore/*`）での `git push` / `gh pr create` を、HEAD でチェック未通過ならブロック                                 |
| hook   | `.claude/hooks/guard-bash.sh`         | 多重防御（ベストエフォート）。`.env` 参照・グロブ / 展開、git の `--no-index` / `--output` をブロック。jq 不在時は fail closed。主たる防御は allow を固定形に限定すること |
| rule   | `.claude/rules/testing-guidelines.md` | テスト設計・UT の方針                                                                                                                                                     |
| review | `.claude/review.md`                   | reviewer が見るリポジトリ固有の観点                                                                                                                                       |
| 設定   | `.claude/project.settings.json`       | 固有の allow・deny・フック。conventions の sync で `settings.json` にマージされる                                                                                         |
| PR     | `.github/pull_request_template.md`    | PR 本文の形式                                                                                                                                                             |

`settings.json`・`rules/shared/`・配布されたスキル・エージェント・フックは生成物なので直接編集しない（変更は conventions 側か `project.settings.json` で行う）。

## ルール

- チェック: `./scripts/check` を HEAD で通してから push / PR 作成する（hook は実行前に判定するため、check と push は別コマンドで実行する）
- ビルド: `./scripts/check` に `next build` は含めない（RSC ページがビルド時にバックエンドへ fetch するため）。ビルド起因の問題は Vercel プレビューで確認する
- テスト: 方針は `.claude/rules/testing-guidelines.md`。バグ改修は再現テストを先に書く
- UI 変更がある場合は、PR 作成前に `npm run dev` で目視確認する
- `git add -A` は使わない

## デプロイ（Vercel）

| ブランチ           | デプロイ先                                    |
| ------------------ | --------------------------------------------- |
| `main`             | Production（`/release` の昇格 PR のマージ時） |
| `develop`          | Preview                                       |
| 作業ブランチ（PR） | Preview                                       |

- Production Branch（`main`）は Vercel ダッシュボードで設定する（`vercel.json` では指定できない）
