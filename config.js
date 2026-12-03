// AI 審查庭設定。部署後端後，把 functionUrl 換成你的 Supabase Edge Function 網址。
// 留空白時，App 會以「示範模式」執行（不連線 AI）。
// 這個檔案會公開，不要把 API 金鑰寫在這裡。
window.ARBITER_CONFIG = {
  functionUrl: "https://bhgjjjmzqrhrmaveqgor.supabase.co/functions/v1/arbiter "
  version: "1.2.1"
};
