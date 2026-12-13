
"use strict";

// ==========================================
// 01. الأدوات والمتغيرات الأساسية
// ==========================================

const $ = (id) => document.getElementById(id);

const root = document.documentElement;


// ==========================================
// 02. الوضع الليلي والنهاري
// ==========================================

let theme = "dark";

try {
    theme = localStorage.getItem("cloud-theme") || "dark";
} catch {}

function applyTheme() {
    root.dataset.theme = theme;

    $("theme").textContent =
        theme === "dark" ? "☀" : "☾";
}

applyTheme();

$("theme").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";

    applyTheme();

    try {
        localStorage.setItem("cloud-theme", theme);
    } catch {}
});


// ==========================================
// 03. قائمة التنقل على الجوال
// ==========================================

$("menu").addEventListener("click", () => {
    const isOpen = $("links").classList.toggle("open");

    $("menu").setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

$("links").querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        $("links").classList.remove("open");

        $("menu").setAttribute(
            "aria-expanded",
            "false"
        );
    });
});


// ==========================================
// 04. طرق النشر: GitHub وRailway CLI
// ==========================================

const modes = {
    git: {
        steps: [
            ["VS Code", "Edit & save"],
            ["GitHub", "Commit & push"],
            ["Railway", "Build & deploy"],
            ["Website", "Public HTTPS"]
        ],

        commands:
            'git add index.html style.css script.js\n' +
            'git commit -m "Update website"\n' +
            'git push origin main'
    },

    cli: {
        steps: [
            ["VS Code", "Edit & save"],
            ["Railway CLI", "Upload files"],
            ["Railway", "Build & deploy"],
            ["Website", "Public HTTPS"]
        ],

        commands:
            "railway.cmd login\n" +
            "railway.cmd status\n" +
            "railway.cmd up --website"
    }
};


// ==========================================
// 05. عرض مراحل النشر
// ==========================================

function renderMode(mode) {
    const selectedMode = modes[mode];

    $("pipeline").replaceChildren();

    selectedMode.steps.forEach(([name, desc], index) => {

        // إضافة سهم بين المراحل
        if (index) {
            const arrow = document.createElement("span");

            arrow.className = "arrow";
            arrow.textContent = "→";

            $("pipeline").append(arrow);
        }

        // إنشاء بطاقة المرحلة
        const box = document.createElement("div");
        box.className = "pipe";

        const title = document.createElement("b");
        title.textContent = name;

        const description = document.createElement("small");
        description.textContent = desc;

        box.append(title, description);

        $("pipeline").append(box);
    });

    // عرض أوامر طريقة النشر
    $("commands").textContent = selectedMode.commands;

    // تحديد التبويب النشط
    document.querySelectorAll(".tab").forEach((button) => {
        const active = button.dataset.mode === mode;

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );
    });

    $("copy-status").textContent = "";
}


// التنقل بين طرق النشر

document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
        renderMode(button.dataset.mode);
    });
});

// عرض طريقة GitHub افتراضياً
renderMode("git");


// ==========================================
// 06. نسخ الأوامر البرمجية
// ==========================================

$("copy").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(
            $("commands").textContent
        );

        $("copy-status").textContent = "تم النسخ";

    } catch {
        $("copy-status").textContent =
            "تعذر النسخ، حدد الأوامر يدوياً";
    }
});


// ==========================================
// 07. محاكاة عملية النشر Deployment
// ==========================================

const steps = [
    "Scanning local files...",
    "Preparing build context...",
    "Building website...",
    "Publishing static assets...",
    "Checking simulated deployment...",
    "Deployment successful (simulation)."
];

$("deploy").addEventListener("click", () => {
    const button = $("deploy");

    // تعطيل الزر أثناء المحاكاة
    button.disabled = true;

    $("deploy-state").textContent = "Running";

    // تنظيف السجلات السابقة
    $("deploy-log").textContent = "";

    // إعادة شريط التقدم إلى الصفر
    $("progress").style.width = "0%";

    let index = 0;

    const timer = setInterval(() => {

        // إضافة سجل جديد
        $("deploy-log").textContent +=
            "> " + steps[index] + "\n";

        index++;

        // حساب نسبة التقدم
        const percentage =
            (index / steps.length) * 100;

        $("progress").style.width =
            percentage + "%";

        // انتهاء المحاكاة
        if (index === steps.length) {
            clearInterval(timer);

            button.disabled = false;

            button.textContent = "إعادة المحاكاة";

            $("deploy-state").textContent =
                "Success · Demo";
        }

    }, 650);
});


// ==========================================
// 08. حاسبة تكلفة الموارد السحابية
// ==========================================

function calc() {

    // قراءة القيم المدخلة
    const cpu = Number($("cpu").value);

    const ram = Number($("ram").value);

    const hours = Number($("hours").value);

    // تحديث القيم الظاهرة
    $("cpu-val").textContent =
        cpu.toFixed(2) + " vCPU";

    $("ram-val").textContent =
        ram.toFixed(2) + " GB";

    $("hours-val").textContent =
        hours + " h";

    // حساب التكلفة الشهرية التقديرية
    const cpuCost = cpu * 20;

    const ramCost = ram * 10;

    const totalCost =
        (cpuCost + ramCost) * hours / 24;

    $("cost").textContent =
        "$" + totalCost.toFixed(2);
}


// تحديث الحاسبة عند تغيير القيم

["cpu", "ram", "hours"].forEach((id) => {
    $(id).addEventListener("input", calc);
});

// تشغيل الحاسبة عند فتح الموقع
calc();


// ==========================================
// 09. زر العودة إلى أعلى الصفحة
// ==========================================

window.addEventListener(
    "scroll",
    () => {
        $("top").hidden = window.scrollY < 400;
    },
    { passive: true }
);

$("top").addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ==========================================
// End of JavaScript
// Railway Cloud Project - 2026
// ==========================================
