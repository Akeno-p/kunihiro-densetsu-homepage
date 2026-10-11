1. Astro をインストールする

npm install astro

package.json・package-lock.json・node_modules/ が自動で作られます。

2. 動作確認用のページを作る

src/pages/index.astro を作ります（前回の手順4と同じ内容です）。

3. .gitignore に追記する

# 依存パッケージ・ビルド結果・自動生成ファイル
node_modules/
dist/
.astro/

4. 開発サーバーを起動する

npx astro dev

http://localhost:4321 を開いて表示を確認します。止めるときは Ctrl + C
を押します。

5. Tailwind を追加する

npx astro add tailwind