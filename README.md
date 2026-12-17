# [Ignite UI for Angular 11.1 動作変更]IgxGrid, IgxTreeGrid, IgxHierarchicalGrid: 列リサイズ時の編集モードについて

IgxGrid で、列のリサイズ時にセルの編集モードを終了させるサンプルです。
バージョン 11.1.0 以降の IgxGrid は、列をリサイズしても編集モードを維持します。
列のリサイズ後に編集モードを終了したい場合は、`columnResized` イベントで `endEdit` メソッドを呼びます。

詳しい解説は、KB 記事「[[Ignite UI for Angular 11.1 動作変更]IgxGrid, IgxTreeGrid, IgxHierarchicalGrid: 列リサイズ時の編集モードについて](https://kb.jp.infragistics.com/?p=5359)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `onResize` メソッドで、`endEdit(true)` を呼んで編集モードを終了しています。
- [src/app/home/home.html](src/app/home/home.html): すべての列をリサイズ可能・編集可能にし、`columnResized` イベントで `onResize` を呼んでいます。
- [src/app/home/data.ts](src/app/home/data.ts): グリッドに表示する顧客のデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
