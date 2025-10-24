const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname)); // يقدّم كل الملفات من المجلد الرئيسي

app.post("/submit", (req, res) => {
  const submission = req.body;
  const filePath = path.join(__dirname, "submissions.json");

  fs.readFile(filePath, "utf8", (err, data) => {
    let submissions = [];
    if (!err && data) {
      try {
        submissions = JSON.parse(data);
      } catch {
        submissions = [];
      }
    }
    submissions.push(submission);
    fs.writeFile(filePath, JSON.stringify(submissions, null, 2), (err) => {
      if (err) {
        console.error("خطأ في الحفظ:", err);
        return res.status(500).json({ message: "خطأ أثناء الحفظ" });
      }
      res.json({ message: "تم حفظ التصويت بنجاح" });
    });
  });
});

app.get("/results", (req, res) => {
  const filePath = path.join(__dirname, "submissions.json");
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err || !data) return res.json([]);
    try {
      res.json(JSON.parse(data));
    } catch {
      res.json([]);
    }
  });
});

app.listen(PORT, () => console.log(`الخادم يعمل على http://localhost:${PORT}`));
