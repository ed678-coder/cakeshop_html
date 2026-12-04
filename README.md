# 焙日手作蛋糕工作室（Sunlit Crumb Bakery）靜態網站

傳統多頁式 HTML 網站（無 React／前端框架），專為香港特色手作蛋糕小店設計，可直接部署至 Vercel 並綁定自訂網域。

## 檔案結構

- `index.html` — 首頁（品牌主視覺、小店特色、招牌推介、訂購流程、電郵通知登記）
- `products.html` — 產品頁（分類篩選、6 款特色蛋糕售價與 WhatsApp 預填落單連結、自取及送貨須知）
- `about.html` — 自我介紹頁（主理人與工作室故事、食材堅持、常見問題 FAQ、聯絡及電郵登記）
- `css/style.css` — 全站共用的響應式樣式表
- `js/main.js` — 手機選單、產品分類篩選、FAQ 開合及 `dataLayer` 事件推送
- `images/` — 首頁、產品與工作室圖片
- `sitemap.xml` / `robots.txt` — 搜尋引擎索引設定
- `vercel.json` — Vercel 靜態網站與資源快取設定

## 上線前必改項目

1. **換上你的正式網址（網域）**
   將所有檔案中的 `https://cakeshophtml-one.vercel.app` 搜尋並替換為你的實際網域（涵蓋 `index.html`、`products.html`、`about.html` 的 `canonical`、`og:url`、`og:image`、JSON-LD，以及 `sitemap.xml` 與 `robots.txt`）。
2. **補齊 WhatsApp 電話號碼**
   將 `8526542xxxx` 與 `852-6542xxxx` 替換為你的完整 WhatsApp 電話號碼。
3. **接駁 Google Tag Manager（GTM）**
   在 3 個 HTML 頁面的 `<head>` 及 `<body>` 開頭已預留 GTM 程式碼，只需將 `GTM-XXXXXXX` 換成你的 GTM 容器 ID。
   `js/main.js` 已自動推送以下兩個自訂事件至 `window.dataLayer`，你在 GTM 建立對應的 Custom Event Trigger 即可轉發至 GA4：
   - `whatsapp_click`：點擊任何 `wa.me` WhatsApp 落單連結時觸發（附帶 `button_location`、`product_name`、`page_path`）
   - `email_submit`：提交電郵通知表單時觸發（附帶 `form_location`、`page_path`）
4. **電郵表單後端（選配）**
   目前 `.js-email-form` 為靜態示範並會即時觸發 `email_submit` 事件；如需實際收集電郵名單，可接駁 Formspree、Resend 或 Vercel Serverless Function。

## 部署至 Vercel

1. 將整個資料夾上載至 GitHub，或安裝 Vercel CLI 後於資料夾內執行 `vercel --prod`。
2. 在 Vercel 專案設定 **Domains** 新增你的自訂網址並完成 DNS 設定即可。
