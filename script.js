
function updateViewsGoal() {
  const goal = Number(document.getElementById("viewsGoal").value);
  const current = Number(document.getElementById("currentViews").value);
  const result = document.getElementById("viewsResult");
  const progress = document.getElementById("viewsProgress");

  if (!Number.isFinite(current) || current < 0) {
    result.textContent = "أدخل عدد مشاهدات صحيحًا.";
    progress.value = 0;
    return;
  }

  const percent = Math.min((current / goal) * 100, 100);
  progress.value = percent;

  result.textContent =
    `حققت ${percent.toFixed(1)}% من هدفك. المتبقي ${Math.max(goal - current, 0)} مشاهدة.`;
}
