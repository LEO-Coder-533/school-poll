async function loadResults() {
  const container = document.getElementById("results");

  try {
    const response = await fetch("/results?" + new Date().getTime());
    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      container.innerHTML = "<p>لا توجد نتائج بعد.</p>";
      return;
    }

    container.innerHTML = data
      .map(r => `
        <div class="result">
          <p><strong>الاسم:</strong> ${escapeHtml(r.name)}</p>
          <p><strong>الفصل:</strong> ${escapeHtml(r.className)}</p>
          <p><strong>الصف:</strong> ${escapeHtml(r.grade)}</p>
          <p><strong>المعلم:</strong> ${escapeHtml(r.teacher)}</p>
          <p><strong>المادة:</strong> ${escapeHtml(r.subject)}</p>
          <p><strong>التقييم:</strong> ${escapeHtml(r.rating)}</p>
          <p><strong>السبب:</strong> ${escapeHtml(r.reason)}</p>
          <p style="font-size:12px;color:#333;margin-top:8px;">${new Date(r.ts || "").toLocaleString('ar-EG') || ""}</p>
        </div>
      `).join("");

  } catch (err) {
    console.error("خطأ أثناء تحميل النتائج:", err);
    container.innerHTML = "<p>حدث خطأ أثناء تحميل النتائج.</p>";
  }
}

function escapeHtml(text) {
  if (!text) return "";
  return String(text).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
}

loadResults();
