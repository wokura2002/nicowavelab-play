# Lumina SFX の出典（www/snd/）

[Lumina SFX](https://github.com/LuminaBench/lumina-sfx)（オフラインの効果音の道具。コードは MIT）で描いた音。**音のライセンスは Lumina Open Game Audio License 1.0**
（商用のゲームで使ってよい・表記は要らない・音を単独の効果音パックとして再配布しない）。元の録音は Freesound の CC0。
`tools/sfx/import-lumina.mjs` が Lumina で描き、フィルターをかけてピーク -1 dBFS の MP3（モノラル）にして書き出している（釣り合いは `www/js/sfx.js` の VOL）。

| ファイル | 用途 | 長さ | Lumina の id と作り方 | 元の録音（題・作者・license・確かめた日） | 選んだ理由 |
| --- | --- | --- | --- | --- | --- |
| dogtag.mp3 | ドッグタグの鎖の短い「チャリ」（自機が強く打たれたとき）。0.4 秒 | 0.40s | `key-ring-jingle`（highpass=f=500:poles=2・頭から 0.4 秒） | [Keys Jingling 1_3](https://freesound.org/people/Joao_Janz/sounds/485108/) by Joao_Janz（CC0-1.0・2026-11-21） | 鍵束のジャラ（0.51 秒）。小さい金属の輪が触れ合う音で、ドッグタグの鎖に近い。頭の 0.4 秒だけ使い、500 Hz より下を切った |
