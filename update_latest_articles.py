#!/usr/bin/env python3
"""トップページのブログ・note最新記事（各3件）をRSSから更新する。

- 取得はこのスクリプト側のみ。ページ側の外部依存・CSPは増やさない。
- feedparser は ~/workspace/tools/feedparser-parse のローカル.venv を使う。
  システムpythonで実行された場合は、その.venvで自分を再実行する。
- index.html の <!-- latest-articles:start/end --> の間だけを差し替える。
- 変更がなければファイルは書き換えない（終了コード0、"unchanged" と表示）。
- 取得・解析に失敗したら何も書き換えずに終了コード1。
"""
import html
import os
import re
import sys
import urllib.request
from datetime import datetime, timezone, timedelta
from pathlib import Path

try:
    import feedparser
except ImportError:
    venv_python = Path.home() / "workspace/tools/feedparser-parse/.venv/bin/python"
    if venv_python.exists() and os.environ.get("_LATEST_ARTICLES_REEXEC") != "1":
        os.environ["_LATEST_ARTICLES_REEXEC"] = "1"
        os.execv(str(venv_python), [str(venv_python), __file__, *sys.argv[1:]])
    raise

JST = timezone(timedelta(hours=9))
INDEX = Path(__file__).resolve().parent / "index.html"
FEEDS = [
    ("ブログ", "https://device-check-memo.hatenablog.com/rss",
     "device-check-memo.hatenablog.com"),
    ("note", "https://note.com/astroboy297/rss", "note.com"),
]
COUNT = 3
START = "<!-- latest-articles:start -->"
END = "<!-- latest-articles:end -->"


def fetch_entries(label, url, host):
    req = urllib.request.Request(
        url, headers={"User-Agent": "Mozilla/5.0 (latest-articles updater)"})
    with urllib.request.urlopen(req, timeout=20) as res:
        data = res.read()
    feed = feedparser.parse(data)
    entries = []
    for e in feed.entries[:COUNT]:
        title = (e.get("title") or "").strip()
        link = (e.get("link") or "").strip()
        parsed = e.get("published_parsed") or e.get("updated_parsed")
        if not title or not link.startswith(f"https://{host}/") or not parsed:
            raise ValueError(f"{label}: 記事データが不完全です: {title!r} {link!r}")
        date = datetime(*parsed[:6], tzinfo=timezone.utc).astimezone(JST).date()
        entries.append({"label": label, "title": title, "link": link, "date": date})
    if len(entries) < COUNT:
        raise ValueError(f"{label}: 記事が{COUNT}件取得できませんでした")
    return entries


def existing_descs(section):
    """既存カードの説明文をURLごとに保持する（「note・有料記事」等の表記を残すため）。"""
    descs = {}
    for link, desc in re.findall(
            r'<a class="card" href="([^"]+)">.*?<div class="desc">([^<]*)</div>',
            section, re.S):
        descs[link] = desc
    return descs


def render(entries, descs):
    latest = max(e["date"] for e in entries)
    lines = [f"  <h2>最新記事（{latest.isoformat()}時点）</h2>"]
    for e in entries:
        desc = descs.get(e["link"]) or f'{e["label"]}・{e["date"].isoformat()}'
        lines += [
            f'  <a class="card" href="{html.escape(e["link"], quote=True)}">',
            f'    <div class="title">{html.escape(e["title"])}</div>',
            f'    <div class="desc">{html.escape(desc)}</div>',
            "  </a>",
        ]
    return "\n".join(lines)


def main():
    entries = []
    for label, url, host in FEEDS:
        entries += fetch_entries(label, url, host)

    text = INDEX.read_text(encoding="utf-8")
    pattern = re.compile(
        r"(?P<indent>[ ]*)" + re.escape(START) + r"\n(?P<body>.*?)\n[ ]*" + re.escape(END),
        re.S)
    m = pattern.search(text)
    if not m:
        print("error: latest-articles マーカーが見つかりません", file=sys.stderr)
        return 1

    new_body = render(entries, existing_descs(m.group("body")))
    if new_body == m.group("body"):
        print("unchanged: 最新記事に変更はありません")
        return 0

    new_text = text[:m.start("body")] + new_body + text[m.end("body"):]
    tmp = INDEX.with_suffix(".html.tmp")
    tmp.write_text(new_text, encoding="utf-8")
    tmp.replace(INDEX)
    print("updated: 最新記事を差し替えました")
    for e in entries:
        print(f'  {e["label"]} {e["date"].isoformat()} {e["title"]}')
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:  # 取得・解析失敗時は書き換えずに失敗として返す
        print(f"error: {exc}", file=sys.stderr)
        sys.exit(1)
