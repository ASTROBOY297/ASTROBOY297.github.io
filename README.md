# ASTROBOY297.github.io 公開手順メモ

GitHub Pages 用の静的サイト。単一HTMLファイル構成（CSS/JSインライン、外部依存なし）。

## ファイル構成

- `index.html` … プロフィール＋リンク集（ブログ／note／YouTube／ツール）
- `gacha/index.html` … ドッカンバトル ガチャシミュレーション
- `pachinko/index.html` … パチンコ・スロット履歴計算（手入力版）

## 公開手順

### 1. リポジトリ作成

1. GitHub にログイン（ユーザー名 ASTROBOY297）
2. 右上の「+」→「New repository」
3. Repository name に `ASTROBOY297.github.io` と入力（ユーザー名と完全一致させる）
4. Public を選択して作成

### 2. ファイル配置

方法A（Web画面）:

1. 作成したリポジトリで「uploading an existing file」をクリック
2. このフォルダの中身（`index.html`、`gacha/`、`pachinko/`）をドラッグ＆ドロップ
   - フォルダごとアップロードできる。`README.md` は含めても含めなくてもよい
3. 「Commit changes」で確定

方法B（gitコマンド）:

```bash
cd ~/workspace/github-pages-site
git init
git add .
git commit -m "initial site"
git branch -M main
git remote add origin https://github.com/ASTROBOY297/ASTROBOY297.github.io.git
git push -u origin main
```

### 3. Pages 有効化

- リポジトリ名が `ユーザー名.github.io` の場合、push した時点で自動的に公開されることが多い
- 公開されない場合は Settings → Pages → Source を「Deploy from a branch」、Branch を `main` / `(root)` にして Save
- 数分後 `https://astroboy297.github.io/` で表示確認

### 4. MyDNS サブドメイン接続（任意）

1. MyDNS.JP でアカウント登録し、サブドメイン（例: `astroboy297.mydns.jp`）を取得
2. MyDNS の DNS レコード設定で CNAME を追加:
   - Hostname: 空欄（または取得したサブドメイン名）
   - Type: CNAME
   - Content: `astroboy297.github.io`
3. GitHub リポジトリ Settings → Pages → Custom domain に `astroboy297.mydns.jp` を入力して Save
4. DNS 反映後（数分〜数時間）、Enforce HTTPS にチェック
5. 注意: MyDNS は IP 通知が1週間止まるとエラー表示、1か月で登録データが削除される仕様。定期通知（ログイン／HTTP通知等）を続けること

## 更新方法

ファイルを編集して再アップロード（または git push）するだけ。反映まで数分かかることがある。
