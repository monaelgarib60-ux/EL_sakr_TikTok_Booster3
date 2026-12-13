
function analyze() {
  const input = document.getElementById("videoUrl");
  const result = document.getElementById("result");
  const raw = input.value.trim();

  let parsed;

  try {
    parsed = new URL(raw);
  } catch {
    result.textContent = "من فضلك أدخل رابطًا صحيحًا.";
    return;
  }

  const host = parsed.hostname.toLowerCase();
  const validHost =
    host === "tiktok.com" ||
    host.endsWith(".tiktok.com");

  if (
    !["http:", "https:"].includes(parsed.protocol) ||
    !validHost
  ) {
    result.textContent = "الرابط لازم يكون من TikTok.";
    return;
  }

  result.replaceChildren();

  const message = document.createElement("p");
  message.textContent =
    "تم قبول الرابط. الإحصائيات الفعلية تحتاج إلى مصدر بيانات موثوق أو API مصرح به.";

  const link = document.createElement("a");
  link.href = parsed.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "فتح الفيديو";

  result.append(message, link);
}
