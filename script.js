
function analyze() {
  const input = document.getElementById("videoUrl");
  const result = document.getElementById("result");

  try {
    const url = new URL(input.value.trim());
    const host = url.hostname.toLowerCase();

    if (
      !["http:", "https:"].includes(url.protocol) ||
      !(host === "tiktok.com" || host.endsWith(".tiktok.com"))
    ) {
      throw new Error();
    }

    result.replaceChildren();

    const message = document.createElement("p");
    message.textContent =
      "تم قبول الرابط. الإحصائيات الفعلية تحتاج إلى مصدر بيانات موثوق أو API مصرح به.";

    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "فتح الفيديو";

    result.append(message, link);
  } catch {
    result.textContent = "من فضلك أدخل رابط TikTok صحيحًا يبدأ بـ https://";
  }
}

function updateGoal() {
  const goal = Number(document.getElementById("goal").value);
  const current = Number(document.getElementById("currentFollowers").value);
  const result = document.getElementById("goalResult");
  const bar = document.getElementById("progressBar");

  if (!Number.isFinite(current) || current < 0) {
    result.textContent = "اكتب عدد متابعين صحيحًا.";
    bar.value = 0;
    return;
  }

  const percentage = Math.min((current / goal) * 100, 100);
  bar.value = percentage;

  result.textContent =
    `تقدمك: ${percentage.toFixed(1)}% — باقي ${Math.max(goal - current, 0)} متابع للوصول لهدفك.`;
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(console.error);
  });
}
