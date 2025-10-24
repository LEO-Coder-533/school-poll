const form = document.getElementById("pollForm");
const statusText = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const className = document.getElementById("class").value.trim();
  const grade = document.getElementById("grade").value;
  const teacher = document.getElementById("teacher").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const rating = document.getElementById("rating").value;
  const reason = document.getElementById("reason").value.trim();

  if (!name || !className || !grade || !teacher || !subject || !rating || !reason) {
    statusText.textContent = "من فضلك أكمل كل الحقول";
    statusText.style.color = "red";
    return;
  }

  statusText.textContent = "جارٍ الإرسال...";
  statusText.style.color = "black";

  try {
    const res = await fetch("/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, className, grade, teacher, subject, rating, reason, ts: new Date().toISOString() })
    });

    if (res.ok) {
      statusText.textContent = "تم إرسال الاستفتاء بنجاح";
      statusText.style.color = "green";
      form.reset();
    } else {
      statusText.textContent = "فشل الإرسال";
      statusText.style.color = "red";
    }
  } catch (err) {
    statusText.textContent = "خطأ في الاتصال بالسيرفر";
    statusText.style.color = "red";
    console.error(err);
  }
});
