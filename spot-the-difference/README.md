# 間違い探しショート動画制作フロー

YouTube Shorts などに投稿する間違い探し動画の素材と完成動画を管理するフォルダです。

## フォルダ構成

| フォルダ | 役割 |
| --- | --- |
| `images/approved` | 採用済みの元画像・違いあり画像 |
| `images/drafts` | 確認中の画像素材 |
| `videos` | 作業用のフレーム画像、BGM付き動画 |
| `audio/bgm` | 動画に合わせるBGM |
| `output` | 投稿に使う完成動画 |
| `output/ぼつ` | 投稿から外した動画 |
| `prompts` | 画像生成や企画用のプロンプト |
| `notes` | ルール、答えメモ、レイアウト方針 |
| `tools` | 動画作成用のPowerShellスクリプト |

## 基本フロー

1. 画像生成AIで、横長4:3の「元画像」と「違いあり画像」を作成する。
2. 確認中の画像は `images/drafts` に置く。
3. 採用する画像だけを `images/approved` にコピーする。
4. `tools/create_short_frame.ps1` で、2枚の画像を上下に並べた縦長9:16フレームを `videos` に作成する。
5. `tools/create_bgm_video.ps1` で、フレーム画像にBGMを付けた動画を `videos` に作成する。
6. 投稿に使う動画だけ、`YYMMDD_情景の短い説明.mp4` の名前で `output` に保存する。

## フレーム画像の作成

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\create_short_frame.ps1 `
  -TopImage .\images\approved\001_park_children_base.png `
  -BottomImage .\images\approved\001_park_children_diff.png `
  -OutputPath .\videos\001_park_children_short_frame.png
```

初期値では、タイトルは「まちがいは3つ!」、フッターは「わかったらコメントしてね!」になります。

## BGM付き動画の作成

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\create_bgm_video.ps1 `
  -FrameImage .\videos\001_park_children_short_frame.png `
  -BgmPath .\audio\bgm\ひみつのチェック.mp3 `
  -OutputPath .\videos\001_park_children_himitsu_check_bgm.mp4
```

基本の音量は45%です。BGMには短いフェードインとフェードアウトを入れます。

## 投稿用ファイルの保存

完成動画は `output` にまとめます。投稿に使わない動画は `output/ぼつ` に移します。

投稿用ファイル名:

```text
YYMMDD_情景の短い説明.mp4
```

例:

```text
260506_公園子供.mp4
260506_公園仲間外れ.mp4
```

## 企画ルール

- 通常の画像差分だけでなく、「行動・価値観・社会的な違和感」を含む間違い探しも扱う。
- 実在人物、実在事件、特定個人を想起させる内容は避ける。
- 子どもが出る企画では、暴力・性的表現・過度ないじめ・強い恐怖表現を避ける。
- 説教ではなく、コメントしたくなる問いとして見せる。

詳しい方針は以下を参照します。

- [投稿用動画の出力ルール](notes/output_rules.md)
- [ショート動画用レイアウト方針](notes/short_video_layout.md)
- [企画バリエーションメモ](notes/concept_variants.md)
