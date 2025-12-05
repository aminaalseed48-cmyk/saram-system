// 🔁 تبديل الصفحات (التابات)
const tabButtons = document.querySelectorAll(".tab-btn");
const pages = document.querySelectorAll(".page");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // نشيل active من كل التابات
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // نعرض الصفحة المطلوبة
    const target = btn.getAttribute("data-target");
    pages.forEach((p) => {
      if (p.id === target) {
        p.classList.add("active");
      } else {
        p.classList.remove("active");
      }
    });

    // سكرول لطيف لأعلى الصفحة
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// 💡 تبديل حالة الإضاءة (تجريبي)
const toggleLightBtn = document.getElementById("toggleLightBtn");
const lightStatusChip = document.getElementById("lightStatusChip");
const lightText = document.getElementById("lightText");
let lightOn = false;

if (toggleLightBtn && lightStatusChip && lightText) {
  toggleLightBtn.addEventListener("click", () => {
    lightOn = !lightOn;
    if (lightOn) {
      lightStatusChip.textContent = "نشطة";
      lightStatusChip.style.background = "#dcfce7";
      lightStatusChip.style.color = "#166534";
      lightText.textContent = "الإضاءة الليلية تعمل الآن ✨";
    } else {
      lightStatusChip.textContent = "متوقفة";
      lightStatusChip.style.background = "#f3f4f6";
      lightStatusChip.style.color = "#374151";
      lightText.textContent = "في وضع الاستعداد";
    }
  });
}

// 🚰 تبديل حالة المضخة (تجريبي)
const pumpBtn = document.getElementById("pumpBtn");
const pumpStatus = document.getElementById("pumpStatus");
const pumpChip = document.getElementById("pumpChip");
let pumpOn = false;

if (pumpBtn && pumpStatus && pumpChip) {
  pumpBtn.addEventListener("click", () => {
    pumpOn = !pumpOn;
    if (pumpOn) {
      pumpStatus.textContent = "تعمل الآن 💧";
      pumpChip.textContent = "نشط";
      pumpChip.style.background = "#dcfce7";
      pumpChip.style.color = "#166534";
      pumpBtn.textContent = "إيقاف المضخة";
    } else {
      pumpStatus.textContent = "متوقفة";
      pumpChip.textContent = "غير نشط";
      pumpChip.style.background = "#f3f4f6";
      pumpChip.style.color = "#374151";
      pumpBtn.textContent = "تشغيل المضخة";
    }
  });
}

// ☀️ رسم مخطط الطاقة الأسبوعية (صفحة الطاقة الشمسية)
const solarCtx = document.getElementById("solarChart");
if (solarCtx && typeof Chart !== "undefined") {
  new Chart(solarCtx, {
    type: "line",
    data: {
      labels: ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"],
      datasets: [
        {
          label: "الطاقة المنتجة (kWh)",
          data: [2.2, 3, 1.5, 4, 3.5, 4.2, 5],
          borderColor: "#16a34a",
          borderWidth: 3,
          tension: 0.3,
          pointRadius: 3,
        },
      ],
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}

// 📊 رسم مخطط أداء الأنظمة (صفحة الإحصاءات)
const systemsCtx = document.getElementById("systemsChart");
if (systemsCtx && typeof Chart !== "undefined") {
  new Chart(systemsCtx, {
    type: "bar",
    data: {
      labels: ["الطاقة الشمسية", "جمع المياه", "نظام الري", "الإضاءة"],
      datasets: [
        {
          label: "كفاءة النظام (%)",
          data: [92, 88, 95, 90],
          backgroundColor: ["#22c55e", "#0ea5e9", "#4f46e5", "#f97316"],
        },
      ],
    },
    options: {
      indexAxis: "y",
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
        },
      },
    },
  });
}