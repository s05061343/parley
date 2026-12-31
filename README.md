<div align="center">

<img src="readme/banner.jpg" alt="Parley 在電腦與手機上翻譯會議的畫面" width="860" />

# Parley

### 對方說完，中文已經在畫面上。

即時雙語字幕與譯音，打開瀏覽器就能用。

**[立即使用 → parley.liujinlin.cc](https://parley.liujinlin.cc/)**　·　[產品介紹](https://parley.liujinlin.cc/home/)

用 Google 帳號登入，新帳號送 1 小時免費翻譯

</div>

---

## 講完一句，就看到一句

<img src="readme/demo.gif" alt="Parley 即時翻譯一場英文會議：原文在左、中文譯文在右" width="860" />

跨國視訊、海外客戶簡報、外語課程、沒有字幕的影片。Parley 一邊聽一邊翻，原文和譯文同時出現在畫面上，最新一句放大顯示，也能直接用耳機聽譯音。

不用安裝軟體，不用等會後逐字稿。

---

## 用在哪裡

### 線上會議

用哪套會議軟體都行：Teams、Zoom、Google Meet 都可以。開始時分享會議分頁並勾選「分享音訊」，字幕能縮成小視窗浮在會議畫面上，不擋簡報。

<img src="readme/scene1.jpg" alt="線上會議時，Parley 的浮動字幕小視窗疊在會議畫面上" width="620" />

### 面對面交談

出差、接待外賓、看診。手機打開就用麥克風收音，對方說完，中文已經在螢幕上。

<img src="readme/scene2.jpg" alt="Parley 手機版：開始畫面與翻譯中的畫面" width="620" />

### 影片與課程

國外課程、研討會直播、沒有字幕的影片。播放分頁的聲音直接送進 Parley，原文和譯文並排，回頭看也找得到。

<img src="readme/scene3.jpg" alt="Parley 在另一個分頁翻譯英文課程" width="620" />

---

## 功能

| | |
| --- | --- |
| **雙語字幕** | 原文與譯文同時顯示。電腦寬螢幕左右對照，同一句排在同一列 |
| **譯音** | 用接近講者原聲的聲音唸出譯文，也可以換成預設音色或關掉 |
| **浮動字幕** | 字幕獨立成小視窗，疊在會議畫面上方，開會時不用切換視窗 |
| **長時間不中斷** | 連線逾時或卡住時自動接手，並補送接手前 4 秒的聲音，不漏句 |
| **18 種語言** | 繁中、簡中、英、日、韓、西、法、德、義、葡（巴西／葡萄牙）、俄、阿拉伯、印地、泰、越、印尼、馬來 |
| **手機、電腦都能用** | 不用安裝，也能加到主畫面，像 App 一樣開啟 |

---

## 三步開始

1. 打開 **[parley.liujinlin.cc](https://parley.liujinlin.cc/)**，用 Google 帳號登入
2. 選擇聲音來源（會議聲音或麥克風）和要翻成的語言
3. 按「開始翻譯」

<img src="readme/start.jpg" alt="Parley 電腦版開始畫面：左邊選聲音來源，右邊設定翻成的語言與譯音" width="860" />

---

## 兩種使用方式

| | Parley 額度 | 自己的 API Key |
| --- | --- | --- |
| 適合 | 想馬上開始、不想處理設定 | 需要長時間、大量使用 |
| 怎麼開始 | Google 登入即可，新帳號送 1 小時 | 到 [Google AI Studio](https://aistudio.google.com/apikey) 申請免費金鑰，貼到設定 |
| 費用 | 試用免費，用完可以請管理員加發 | Gemini 免費層不收費，沒綁計費就不會有帳單 |
| 聲音怎麼傳 | 經 Parley 轉送服務即時送到 Google Gemini | 從瀏覽器直接送到 Google Gemini |

設定裡隨時可以切換。

---

## 支援平台

| 用法 | 電腦（Chrome／Edge） | 手機 |
| --- | --- | --- |
| 麥克風（現場對話） | ✅ | ✅ |
| 會議／分頁聲音 | ✅ | — |
| 整個系統的聲音 | 分享整個螢幕或視窗時：Windows、ChromeOS；Mac 需 macOS 14.2、Chrome 141 以上 | — |
| 浮動字幕視窗 | ✅ | — |

手機瀏覽器無法擷取其他 App 的聲音，只能用麥克風。

---

## 隱私

- **不錄音、不存字幕**：用 Parley 額度時，聲音只經轉送服務即時送給 Google 翻譯，不會留下錄音或文字。
- **只記帳號和用量**：Parley 只保存你的 Email、使用時間和額度紀錄。
- **自己的金鑰留在你手上**：API Key 存在你的裝置；開了設定同步的話，存在你 Google 雲端硬碟裡只有 Parley 能讀的隱藏資料夾，看不到你的其他檔案。

完整說明見[隱私權政策](https://parley.liujinlin.cc/privacy/)。

---

## 版本與回饋

- 正式版：https://parley.liujinlin.cc/
- 搶先體驗：https://dev.parley.liujinlin.cc/ （新功能會先上這裡）
- 更新紀錄：見右側 Releases
- 問題回報與建議：[Issues](https://github.com/s05061343/parley/issues)
