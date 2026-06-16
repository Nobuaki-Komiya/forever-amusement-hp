# Obsidian Vault Sync セットアップ

Claude.ai / GitHub / Claude Code CLI / Mac の Obsidian を 1 つの vault で同期するための構成と手順です。

## アーキテクチャ

```
Claude.ai チャット
    │  GitHub API (bash_tool 経由 / PAT)
    ▼
GitHub リポジトリ (Obsidian vault)   ← Nobuaki-Komiya/obsidian-vault (private)
    │  Obsidian Git プラグイン auto-pull / auto-push
    ▼
Mac Mini の Obsidian vault
    ▲│  MCP filesystem
    │▼
Claude Code CLI
```

- **書き込み元**: Claude.ai（GitHub API でコミット）と Claude Code CLI（ローカルファイル経由）の両方
- **同期の中心**: GitHub のプライベートリポジトリ
- **Mac への反映**: Obsidian Git プラグインの auto-pull
- **保存先フォルダ**: `Clippings/`

---

## 0. 前提・確定情報

| 項目 | 値 |
| --- | --- |
| GitHub username | `Nobuaki-Komiya` |
| vault リポジトリ | `Nobuaki-Komiya/obsidian-vault`（private、**手動作成が必要** — 後述） |
| 保存先フォルダ | `Clippings/` |
| PAT | fine-grained PAT を**シークレットとして**設定（値はチャットに貼らない） |

> ⚠️ **このリポジトリ作成だけは手動です。** Claude Code on the web の GitHub 連携は `forever-amusement-hp` にスコープされており、新規リポジトリ作成 API が `403` で拒否されます。下記 step 1 を一度だけ手で実行してください。

---

## 1. vault リポジトリを作成（手動・一度だけ）

### 方法 A: GitHub Web UI
1. https://github.com/new を開く
2. **Repository name**: `obsidian-vault`
3. **Visibility**: `Private`
4. **Add a README file** にチェック
5. **Create repository**

### 方法 B: ローカルの Mac で gh CLI
```bash
gh repo create obsidian-vault --private --add-readme
```

作成後、`vault-template/` の中身（`Clippings/` フォルダなど）を vault にコピーして push しておくと、保存先フォルダが最初から存在します。

```bash
# Mac 側で
git clone https://github.com/Nobuaki-Komiya/obsidian-vault.git
cd obsidian-vault
mkdir -p Clippings
touch Clippings/.gitkeep
git add . && git commit -m "Add Clippings folder" && git push
```

---

## 2. PAT（Personal Access Token）を発行

Claude.ai が GitHub API で vault に書き込むためのトークンです。**最小権限の fine-grained PAT** を推奨します。

1. https://github.com/settings/personal-access-tokens/new
2. **Token name**: `claude-ai-obsidian-vault`
3. **Expiration**: 90 日など（無期限は避ける）
4. **Repository access** → **Only select repositories** → `obsidian-vault` のみ
5. **Permissions** → **Repository permissions** → **Contents** を **Read and write** に
6. 生成されたトークンをコピー

> 🔐 **トークンはチャット（Claude.ai / Claude Code）に貼らないでください。** 漏洩リスクがあります。Claude.ai の環境設定（シークレット / 環境変数）に保存し、`GITHUB_TOKEN` などの名前で参照します。

---

## 3. Claude.ai 側の設定（GitHub API 書き込み）

Claude.ai のチャットから vault にノートを保存するときは、bash_tool で GitHub Contents API を叩きます。トークンは環境変数から読み込みます（チャットに直接書かない）。

例（Clippings に Markdown を 1 ファイル作成）:

```bash
# $GITHUB_TOKEN はシークレットから注入される想定
OWNER=Nobuaki-Komiya
REPO=obsidian-vault
PATH_IN_REPO="Clippings/$(date +%Y-%m-%d)-note.md"
CONTENT_B64=$(printf '# タイトル\n\n本文...\n' | base64)

curl -s -X PUT \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$OWNER/$REPO/contents/$PATH_IN_REPO" \
  -d "$(jq -n --arg m "Add note from Claude.ai" --arg c "$CONTENT_B64" --arg b main \
        '{message:$m, content:$c, branch:$b}')"
```

> 既存ファイルを更新する場合は、先に GET で `sha` を取得して body に含めます。

---

## 4. Mac Mini の Obsidian Git プラグイン設定（auto-pull）

1. Obsidian で vault を開く（`obsidian-vault` を clone したフォルダを vault として開く）
2. **Settings → Community plugins → Browse** で **"Obsidian Git"** をインストール → Enable
3. **Settings → Obsidian Git** で以下を設定:

| 設定 | 値 | 意味 |
| --- | --- | --- |
| Vault backup interval (minutes) | `10` | 定期 auto-commit + push |
| Auto pull interval (minutes) | `5` | GitHub から定期 pull（Claude.ai の書き込みを取り込む） |
| Pull updates on startup | `ON` | 起動時に最新を取得 |
| Push on backup | `ON` | backup 時に push |
| Disable notifications | お好みで | |

> Mac は GitHub に push/pull できる認証（SSH 鍵 or PAT）が必要です。`git clone` を HTTPS+PAT で行ったなら macOS の Keychain に保存されます。

---

## 5. Claude Code CLI 側の設定（MCP filesystem）

Claude Code CLI から vault を直接読み書きできるよう、filesystem MCP サーバを vault のローカルパスに向けます。

```bash
# <VAULT_PATH> は Mac 上で vault を clone したフォルダの絶対パス
# 例: /Users/nobuaki/Documents/obsidian-vault
claude mcp add filesystem -- npx -y @modelcontextprotocol/server-filesystem <VAULT_PATH>
```

確認:
```bash
claude mcp list
```

JSON で直接書く場合は `claude-code-mcp.example.json` を参照してください。

---

## 6. 動作確認フロー

1. Claude.ai で「これを vault に保存して」→ `Clippings/` に新規ファイルが GitHub にコミットされる
2. 5 分以内（auto-pull 間隔）に Mac の Obsidian に反映される
3. Claude Code CLI で同じファイルを開いて編集 → ローカル保存
4. Obsidian Git の backup interval で GitHub に push される
5. Claude.ai 側からも最新版が GET で読める

---

## トラブルシュート

- **Claude.ai の書き込みが Mac に来ない** → Obsidian Git の "Auto pull interval" が設定されているか、Mac がスリープしていないか確認。
- **コンフリクト** → 同じファイルを同時編集すると Git コンフリクト。Obsidian Git の通知で気づけるので、こまめに pull。
- **403 / 401** → PAT の権限（Contents: Read and write）と対象リポジトリのスコープ、トークンの有効期限を確認。
- **CLI から書けない** → `<VAULT_PATH>` が正しいか、`claude mcp list` で filesystem が `connected` か確認。
