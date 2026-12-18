// ننتظر حتى تنحمّل الصفحة كلها قبل ما نشغّل الكود
document.addEventListener("DOMContentLoaded", function () {

  // ===== 1) القائمة المنسدلة للجوال =====
  var menuBtn = document.querySelector(".menu-btn"); // نجيب زر القائمة
  var menu = document.querySelector(".nav-list"); // نجيب قائمة الروابط
  if (menuBtn && menu) { // نتأكد إن العنصرين موجودين بالصفحة
    menuBtn.addEventListener("click", function () { // لما نضغط على الزر
      var isOpen = menu.classList.toggle("open"); // نفتح القائمة أو نسكرها
      menuBtn.setAttribute("aria-expanded", isOpen); // نخبر قارئ الشاشة بحالة القائمة
    });
  }

  // ===== 2) فلترة المنتجات حسب القسم =====
  var filterBtns = document.querySelectorAll(".filter-btn"); // كل أزرار الفلترة
  var products = document.querySelectorAll(".product"); // كل بطاقات المنتجات
  filterBtns.forEach(function (btn) { // نمرّ على كل زر
    btn.addEventListener("click", function () { // لما نضغط على الزر
      var category = btn.getAttribute("data-filter"); // نقرأ القسم المطلوب
      filterBtns.forEach(function (b) { // نمرّ على كل الأزرار
        b.classList.remove("active"); // نشيل التفعيل من الكل
        b.setAttribute("aria-pressed", "false"); // نحدّث حالة الزر لقارئ الشاشة
      });
      btn.classList.add("active"); // نفعّل الزر اللي انضغط
      btn.setAttribute("aria-pressed", "true"); // نحدّث حالته
      products.forEach(function (item) { // نمرّ على كل منتج
        var show = category === "all" || item.getAttribute("data-category") === category; // هل المنتج من القسم؟
        item.classList.toggle("hidden", !show); // نخفيه إذا مو من القسم
      });
    });
  });

  // ===== 3) التحقق من نموذج التواصل =====
  var form = document.getElementById("contact-form"); // نجيب النموذج
  if (form) { // نكمل فقط إذا الصفحة فيها نموذج
    form.addEventListener("submit", function (event) { // لما نضغط إرسال
      event.preventDefault(); // نمنع إعادة تحميل الصفحة
      var valid = true; // نفترض إن كل شي صحيح
      var fields = ["name", "email", "subject", "message"]; // أسماء الحقول
      fields.forEach(function (id) { // نمرّ على كل حقل
        var input = document.getElementById(id); // نجيب الحقل
        var error = document.getElementById(id + "-error"); // نجيب مكان رسالة الخطأ
        var value = input.value.trim(); // نقرأ القيمة بدون مسافات زايدة
        var message = ""; // رسالة الخطأ تبدأ فاضية
        if (value === "") { // إذا الحقل فاضي
          message = "هذا الحقل مطلوب."; // رسالة الخطأ
        } else if (id === "email" && !/^\S+@\S+\.\S+$/.test(value)) { // إذا البريد شكله غلط
          message = "اكتبي بريداً صحيحاً مثل name@example.com."; // رسالة الخطأ
        } else if (id === "message" && value.length < 10) { // إذا الرسالة قصيرة
          message = "الرسالة لازم تكون 10 أحرف على الأقل."; // رسالة الخطأ
        }
        error.textContent = message; // نعرض الرسالة (أو نمسحها)
        input.classList.toggle("invalid", message !== ""); // نلوّن الحقل بالأحمر إذا فيه خطأ
        if (message !== "") { valid = false; } // إذا فيه خطأ، النموذج مو صحيح
      });
      var success = document.getElementById("form-success"); // رسالة النجاح
      success.classList.toggle("hidden", !valid); // نعرضها فقط إذا كل شي صحيح
      if (valid) { form.reset(); } // نفرّغ الحقول بعد النجاح
    });
  }
});
