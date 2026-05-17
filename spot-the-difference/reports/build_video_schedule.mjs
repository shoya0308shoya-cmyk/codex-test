import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = "C:/Users/t0702/projects/こでちゃん/codex-test/spot-the-difference/reports";
const outputPath = path.join(outputDir, "spot_the_difference_video_schedule.xlsx");

const videos = [
  {
    no: 1,
    fileName: "260506_公園子供.mp4",
    title: "公園子供",
    summary: "公園で遊ぶ子どもたち。帽子・花・ボールを探す王道タイプ。",
    creationDate: "2026-05-06",
    postDate: "2026-06-01",
    duration: 34.84,
    sizeMb: 2.97,
    theme: "通常の画像差分",
    status: "投稿候補",
    notes: "答えメモあり: 001_park_children_answer.md",
  },
  {
    no: 2,
    fileName: "260506_公園仲間外れ.mp4",
    title: "公園仲間外れ",
    summary: "仲間外れの場面。画像差分2つ＋行動の違和感を考える型。",
    creationDate: "2026-05-06",
    postDate: "2026-06-02",
    duration: 29.93,
    sizeMb: 2.83,
    theme: "社会的な間違い",
    status: "投稿候補",
    notes: "答えメモあり: 002_exclusion_answer.md",
  },
  {
    no: 3,
    fileName: "260506_リビング家族.mp4",
    title: "リビング家族",
    summary: "家族がリビングで過ごす日常シーン。やさしい生活感の題材。",
    creationDate: "2026-05-06",
    postDate: "2026-06-03",
    duration: 49.8,
    sizeMb: 3.28,
    theme: "通常の画像差分",
    status: "投稿候補",
    notes: "素材: 003_living_family_base/diff",
  },
  {
    no: 4,
    fileName: "260506_パン屋親子.mp4",
    title: "パン屋親子",
    summary: "親子でパン屋にいる明るい店内シーン。",
    creationDate: "2026-05-06",
    postDate: "2026-06-04",
    duration: 47.33,
    sizeMb: 3.53,
    theme: "通常の画像差分",
    status: "投稿候補",
    notes: "素材: 004_bread_kid_base/diff",
  },
  {
    no: 5,
    fileName: "260510_筋トレ.mp4",
    title: "筋トレ",
    summary: "ジムで筋トレをする元気な題材。アップテンポなBGM向き。",
    creationDate: "2026-05-10",
    postDate: "2026-06-05",
    duration: 60.0,
    sizeMb: 3.9,
    theme: "通常の画像差分",
    status: "投稿候補",
    notes: "素材: 006_gym_bashotori_base/diff",
  },
  {
    no: 6,
    fileName: "260510_電車場所取り.mp4",
    title: "電車場所取り",
    summary: "電車内の場所取りがテーマ。公共マナーも考える企画。",
    creationDate: "2026-05-10",
    postDate: "2026-06-06",
    duration: 35.04,
    sizeMb: 2.7,
    theme: "社会的な間違い",
    status: "投稿候補",
    notes: "素材: 007_train_bashotori_base/diff",
  },
  {
    no: 7,
    fileName: "260510_カフェ場所取り.mp4",
    title: "カフェ場所取り",
    summary: "カフェの場所取りがテーマ。日常マナーをコメントしたくなる型。",
    creationDate: "2026-05-10",
    postDate: "2026-06-07",
    duration: 29.93,
    sizeMb: 2.35,
    theme: "社会的な間違い",
    status: "投稿候補",
    notes: "素材: 008_cafe_bashotori_base/diff",
  },
];

const workbook = Workbook.create();
const summary = workbook.worksheets.add("Summary");
const schedule = workbook.worksheets.add("Video Schedule");
const rules = workbook.worksheets.add("Rules");

summary.showGridLines = false;
schedule.showGridLines = false;
rules.showGridLines = false;

summary.getRange("A1").values = [["間違い探し動画 投稿管理サマリー"]];
summary.getRange("A1:F1").format.font = { bold: true, size: 18, color: "#243B53" };
summary.getRange("A1:F1").format.fill = { color: "#2F4858" };
summary.getRange("A1:F1").format.rowHeightPx = 34;

summary.getRange("A3:B7").values = [
  ["完成動画数", videos.length],
  ["初回投稿予定日", "2026-06-01"],
  ["毎日更新終了予定", "2026-06-07"],
  ["平均尺(秒)", videos.reduce((sum, video) => sum + video.duration, 0) / videos.length],
  ["合計尺(秒)", videos.reduce((sum, video) => sum + video.duration, 0)],
];
summary.getRange("A3:A7").format.font = { bold: true, color: "#243B53" };
summary.getRange("B3:B7").format.fill = { color: "#EAF4F4" };
summary.getRange("B6:B7").setNumberFormat("0.0");

summary.getRange("D3:F5").values = [
  ["テーマ", "本数", "比率"],
  ["通常の画像差分", videos.filter((video) => video.theme === "通常の画像差分").length, "=E4/$B$3"],
  ["社会的な間違い", videos.filter((video) => video.theme === "社会的な間違い").length, "=E5/$B$3"],
];
summary.getRange("D3:F3").format.font = { bold: true, color: "#FFFFFF" };
summary.getRange("D3:F3").format.fill = { color: "#33658A" };
summary.getRange("F4:F5").setNumberFormat("0%");

summary.getRange("D7:F7").values = [["ステータス", videos.filter((video) => video.status === "投稿候補").length, "投稿候補"]];
summary.getRange("D7").format.font = { bold: true, color: "#243B53" };
summary.getRange("E7:F7").format.fill = { color: "#EAF4F4" };

const summaryRows = videos.map((video) => [
  video.no,
  video.postDate,
  video.title,
  video.theme,
  video.duration,
  video.summary,
]);
summary.getRange("A10:F10").values = [["No", "投稿予定日", "タイトル", "テーマ", "尺(秒)", "要約"]];
summary.getRange(`A11:F${10 + summaryRows.length}`).values = summaryRows;
summary.getRange("A10:F10").format.font = { bold: true, color: "#FFFFFF" };
summary.getRange("A10:F10").format.fill = { color: "#2F4858" };
summary.getRange("A11:F17").format.fill = { color: "#F7FAFC" };
summary.getRange("E11:E17").setNumberFormat("0.0");
summary.getRange("F11:F17").format.wrapText = true;
summary.getRange("A:F").format.font = { name: "Yu Gothic" };
summary.getRange("A:A").format.columnWidthPx = 150;
summary.getRange("B:B").format.columnWidthPx = 100;
summary.getRange("C:C").format.columnWidthPx = 130;
summary.getRange("D:D").format.columnWidthPx = 140;
summary.getRange("E:E").format.columnWidthPx = 80;
summary.getRange("F:F").format.columnWidthPx = 500;

const chart = summary.charts.add("bar", summary.getRange("D3:E5"));
chart.setPosition("H3", "N16");
chart.title = "テーマ別本数";
chart.hasLegend = false;
chart.xAxis = { axisType: "textAxis" };
chart.yAxis = { numberFormatCode: "0" };

const headers = [
  "No",
  "ファイル名",
  "タイトル",
  "要約",
  "作成日",
  "投稿予定日",
  "尺(秒)",
  "サイズ(MB)",
  "テーマ",
  "ステータス",
  "メモ",
];
schedule.getRange("A1:K1").values = [headers];
schedule.getRange(`A2:K${videos.length + 1}`).values = videos.map((video) => [
  video.no,
  video.fileName,
  video.title,
  video.summary,
  video.creationDate,
  video.postDate,
  video.duration,
  video.sizeMb,
  video.theme,
  video.status,
  video.notes,
]);
const scheduleTable = schedule.tables.add(`A1:K${videos.length + 1}`, true, "VideoScheduleTable");
scheduleTable.style = "TableStyleMedium2";
schedule.freezePanes.freezeRows(1);
schedule.getRange("A:K").format.font = { name: "Yu Gothic", size: 10 };
schedule.getRange("D:D").format.wrapText = true;
schedule.getRange("K:K").format.wrapText = true;
schedule.getRange("A2:K8").format.rowHeightPx = 46;
schedule.getRange("E:F").setNumberFormat("yyyy-mm-dd");
schedule.getRange("G:H").setNumberFormat("0.0");
schedule.getRange("A:A").format.columnWidthPx = 44;
schedule.getRange("B:B").format.columnWidthPx = 210;
schedule.getRange("C:C").format.columnWidthPx = 120;
schedule.getRange("D:D").format.columnWidthPx = 430;
schedule.getRange("E:F").format.columnWidthPx = 105;
schedule.getRange("G:H").format.columnWidthPx = 80;
schedule.getRange("I:I").format.columnWidthPx = 135;
schedule.getRange("J:J").format.columnWidthPx = 90;
schedule.getRange("K:K").format.columnWidthPx = 240;

rules.getRange("A1:D1").merge();
rules.getRange("A1").values = [["運用メモ"]];
rules.getRange("A1").format.font = { bold: true, size: 16, color: "#FFFFFF" };
rules.getRange("A1").format.fill = { color: "#2F4858" };
rules.getRange("A3:B9").values = [
  ["投稿開始", "2026-06-01"],
  ["投稿頻度", "毎日1本"],
  ["対象フォルダ", "spot-the-difference/output"],
  ["除外", "output/ぼつ は投稿対象外"],
  ["ファイル名ルール", "YYMMDD_情景の短い説明.mp4"],
  ["制作フロー", "画像2枚 -> フレーム画像 -> BGM付き動画 -> outputへ保存"],
  ["補足", "要約はファイル名、答えメモ、素材名から作成。必要に応じて投稿文やハッシュタグ列を追加する。"],
];
rules.getRange("A3:A9").format.font = { bold: true, color: "#243B53" };
rules.getRange("B3:B9").format.wrapText = true;
rules.getRange("A:A").format.columnWidthPx = 130;
rules.getRange("B:B").format.columnWidthPx = 620;
rules.getRange("A:D").format.font = { name: "Yu Gothic" };

await fs.mkdir(outputDir, { recursive: true });

const inspect = await workbook.inspect({
  kind: "table",
  range: "Video Schedule!A1:K8",
  include: "values,formulas",
  tableMaxRows: 12,
  tableMaxCols: 12,
});
console.log(inspect.ndjson);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 50 },
  summary: "final formula error scan",
});
console.log(errors.ndjson);

for (const sheetName of ["Summary", "Video Schedule", "Rules"]) {
  const preview = await workbook.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  const previewBytes = new Uint8Array(await preview.arrayBuffer());
  await fs.writeFile(path.join(outputDir, `${sheetName.replaceAll(" ", "_")}_preview.png`), previewBytes);
}

const xlsx = await SpreadsheetFile.exportXlsx(workbook);
await xlsx.save(outputPath);
console.log(`saved ${outputPath}`);
