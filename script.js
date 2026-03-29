// --------------------- البيانات: 5 صفحات (أسئلة ورسائل معايدة) ---------------------
// كل صفحة تحتوي على: سؤال، نص الزر الثابت، نص الزر المتحرك، ومعايدة تظهر عند الضغط على الثابت (تنتقل للصفحة التالية)
// الصفحة الخامسة عند الضغط على الزر الثابت تظهر معايدة ختامية رائعة ويمكن إعادة البداية أو تثبيت احتفال.

const pagesData = [
  {
    question: "يسطي جاية معاك بلينك ؟",
    fixedAnswer: "اقر واعترف وابصم انه اه انا اللي طلبت",
    movingAnswer: "لا لا لا لا ✋🏻",
    congratMessage:
      "يسطي فكرة اللينك دي قديمة قوي بس انا كنت ناوي اعملها لحبيبتي المستقبلية وكنت ناوي اجبلك انت العربية بس خلاص كدة مضطر اجيبلها هي كدة العربية ❤",
  },
  {
    question: "يسطي هل انت خمساية زي ما يوسف الخمساية بيقول عليك ؟",
    fixedAnswer: "اه انا خمساية وبفتخر 😎",
    movingAnswer: " يوسف الخمساية اللي خمساية 😏",
    congratMessage: "اللي بعده يا خمساية ❤",
  },
  {
    question:
      "هل انت يسطي شايف اني بعاندك وبعترض عليك في كل حاجة وبفتي ولا انت ظالمني؟ ",
    fixedAnswer: "انا فعلاً ظالمك وانت عمي وعم نوبل وعم يوسف الخمساية 🤝",
    movingAnswer: "لا انت بتفتااااااي ومتلفن يسطي",
    congratMessage: "بالصواب اجبت يابني اللي بعدوووووووه ",
  },
  {
    question:
      "هل انت يسطي عارف انه انا لسة مانمتش بسبب اللينك ده والمعايدة دي وانا ماعرفش اصلا يتعمل ازاي وقاعد عمال الف حوالين نفسي ؟",
    fixedAnswer: "عارف يسطي وانت عمي وعم نوبل وعم يوسف الخمساية ❤",
    movingAnswer: " لا والله انا مش عارف انت بتفتااااااي ومتلفن يسطي",
    congratMessage: " اللي بعده علشان ما كدبت يسطي 😌❤",
  },
  {
    question: "هل انت يسطي بتكره المنيا وملوي ؟",
    fixedAnswer: "اه انا بكرهم يسطي علشان متلفنين ",
    movingAnswer: "أنا بكرهك انت😒",
    congratMessage: "انت عامة عارف انه المتلفنين مش سكتنا ❤",
  },
  {
    question: "كليبر ولا بنزين ؟؟؟",
    fixedAnswer: "كليبر يا حبييييي ",
    movingAnswer: "بنزين يسطي 🥺🥺🥺",
    congratMessage:
      "علشان اخترت كليبر لقيتلك ولاعة تاني غير دي يسطي وحلوة هاتعجبك ❤",
  },
  {
    question: "بص  لو خيروك بين عيونك وبيني انا هاتختار مين ؟",
    fixedAnswer: "اختارك انت يا حبييييي ❤❤❤",
    movingAnswer: "عيوني طبعاً 🙃 ",
    congratMessage: "احا عايز تختار عيونك !!!",
  },
  {
    question: "يسطي هو انت سرك ف بير ؟",
    fixedAnswer: " انا خمساية وبفتخر ❤",
    movingAnswer: "انا البير ذات نفسه",
    congratMessage:
      "يسطي عايزين مانقولش علي موضوع ابعد يا يوسف ده لحد❤ هو ماقالش يا يوسف لغاية دلوقتي بس مسيره هايقول يسطي ",
  },
  {
    question: "يسطي انت فعلاً اولد فاشون ؟",
    fixedAnswer: " انا خمساية وبفتخر ❤",
    movingAnswer: "انا البير ذات نفسه",
    congratMessage:
      "يسطي عايزين مانقولش علي موضوع ابعد يا يوسف ده لحد❤ هو ماقالش يا يوسف لغاية دلوقتي بس مسيره هايقول يسطي ",
  },
];

// متغيرات الحالة العامة
let currentPage = 0; // من 0 إلى 4
let movingBtnPosition = { top: 0, left: 0 };
let moveInterval = null;
let containerRect = null;
let movingBtnRef = null;
let fixedBtnRef = null;
let buttonsAreaRef = null;

// عنصر الجذر
const appRoot = document.getElementById("appRoot");

// دالة لتحريك الزر المتحرك بشكل مراوغ في كل مكان بالصفحة
function setupMovingButtonEscape() {
  if (!movingBtnRef) return;

  // إزالة أي مستمع سابق لتجنب التراكم
  if (window._mouseMoveHandler) {
    document.removeEventListener("mousemove", window._mouseMoveHandler);
    delete window._mouseMoveHandler;
  }

  // دالة الهروب في كل مكان بالصفحة
  const escapeHandler = (e) => {
    if (!movingBtnRef) return;

    const btnRect = movingBtnRef.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // حساب المسافة بين المؤشر والزر
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

    // إذا اقترب الماوس لأقل من 120 بكسل، نحرك الزر بقوة
    if (distance < 120) {
      // الحصول على أبعاد نافذة المتصفح بالكامل
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const btnWidth = movingBtnRef.offsetWidth;
      const btnHeight = movingBtnRef.offsetHeight;

      // الحدود الآمنة (عدم خروج الزر خارج الشاشة)
      const minX = 10;
      const maxX = windowWidth - btnWidth - 10;
      const minY = 10;
      const maxY = windowHeight - btnHeight - 10;

      // اتجاه الهروب: الابتعاد عن الماوس
      let deltaX = btnCenterX - mouseX;
      let deltaY = btnCenterY - mouseY;
      const len = Math.hypot(deltaX, deltaY);
      if (len > 0.01) {
        deltaX /= len;
        deltaY /= len;
      } else {
        deltaX = (Math.random() - 0.5) * 2;
        deltaY = (Math.random() - 0.5) * 2;
      }

      // سرعة الهروب: 80 بكسل + عشوائية قوية
      let moveX = deltaX * 80;
      let moveY = deltaY * 80;
      moveX += (Math.random() - 0.5) * 60;
      moveY += (Math.random() - 0.5) * 60;

      let newLeft = movingBtnRef.offsetLeft + moveX;
      let newTop = movingBtnRef.offsetTop + moveY;

      // تقييد داخل حدود الشاشة
      newLeft = Math.min(maxX, Math.max(minX, newLeft));
      newTop = Math.min(maxY, Math.max(minY, newTop));

      // تطبيق الوضعية المطلقة على مستوى الصفحة
      movingBtnRef.style.position = "fixed";
      movingBtnRef.style.left = newLeft + "px";
      movingBtnRef.style.top = newTop + "px";
      movingBtnRef.style.transition = "left 0.08s linear, top 0.08s linear";
      setTimeout(() => {
        if (movingBtnRef) movingBtnRef.style.transition = "";
      }, 100);
    }
  };

  document.addEventListener("mousemove", escapeHandler);
  window._mouseMoveHandler = escapeHandler;

  // مستمع للأجهزة اللمسية
  const touchHandler = (e) => {
    if (!movingBtnRef) return;
    const touch = e.touches[0];
    if (!touch) return;

    const btnRect = movingBtnRef.getBoundingClientRect();
    const touchX = touch.clientX;
    const touchY = touch.clientY;
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    const distance = Math.hypot(touchX - btnCenterX, touchY - btnCenterY);

    if (distance < 130) {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const btnWidth = movingBtnRef.offsetWidth;
      const btnHeight = movingBtnRef.offsetHeight;
      const minX = 10;
      const maxX = windowWidth - btnWidth - 10;
      const minY = 10;
      const maxY = windowHeight - btnHeight - 10;

      let deltaX = btnCenterX - touchX;
      let deltaY = btnCenterY - touchY;
      const len = Math.hypot(deltaX, deltaY);
      if (len > 0.01) {
        deltaX /= len;
        deltaY /= len;
      } else {
        deltaX = (Math.random() - 0.5) * 2;
        deltaY = (Math.random() - 0.5) * 2;
      }

      let moveX = deltaX * 90;
      let moveY = deltaY * 90;
      moveX += (Math.random() - 0.5) * 70;
      moveY += (Math.random() - 0.5) * 70;

      let newLeft = movingBtnRef.offsetLeft + moveX;
      let newTop = movingBtnRef.offsetTop + moveY;
      newLeft = Math.min(maxX, Math.max(minX, newLeft));
      newTop = Math.min(maxY, Math.max(minY, newTop));

      movingBtnRef.style.position = "fixed";
      movingBtnRef.style.left = newLeft + "px";
      movingBtnRef.style.top = newTop + "px";
      movingBtnRef.style.transition = "left 0.07s, top 0.07s";
      setTimeout(() => {
        if (movingBtnRef) movingBtnRef.style.transition = "";
      }, 100);
      e.preventDefault();
    }
  };

  if (window._touchHandler) {
    document.removeEventListener("touchmove", window._touchHandler);
    document.removeEventListener("touchstart", window._touchHandler);
  }
  document.addEventListener("touchmove", touchHandler, { passive: false });
  document.addEventListener("touchstart", touchHandler);
  window._touchHandler = touchHandler;
}

// دالة لإعادة ضبط موضع الزر المتحرك في مكان عشوائي بالصفحة
function resetMovingButtonPosition() {
  if (!movingBtnRef) return;

  const btnWidth = movingBtnRef.offsetWidth;
  const btnHeight = movingBtnRef.offsetHeight;
  if (btnWidth === 0 || btnHeight === 0) return;

  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  const minX = 20;
  const maxX = windowWidth - btnWidth - 20;
  const minY = 20;
  const maxY = windowHeight - btnHeight - 20;

  let randLeft = Math.random() * maxX;
  let randTop = Math.random() * maxY;
  randLeft = Math.min(maxX, Math.max(minX, randLeft));
  randTop = Math.min(maxY, Math.max(minY, randTop));

  movingBtnRef.style.position = "fixed";
  movingBtnRef.style.left = randLeft + "px";
  movingBtnRef.style.top = randTop + "px";
  movingBtnRef.style.zIndex = "9999";
}

// دالة الانتقال للصفحة التالية (عند الضغط على الزر الثابت)
function goToNextPage() {
  const currentData = pagesData[currentPage];
  // عرض رسالة المعايدة المنبثقة
  showToast(currentData.congratMessage);

  // بعد نصف ثانية ننتقل للصفحة التالية
  setTimeout(() => {
    if (currentPage + 1 < pagesData.length) {
      currentPage++;
      renderPage();
    } else {
      // الصفحة الأخيرة: عرض رسالة نهائية وإعادة البداية
      showToast("بحبك موووووووت❤❤❤❤❤❤❤❤❤❤❤❤❤");
      setTimeout(() => {
        currentPage = 0;
        renderPage();
      }, 6000);
    }
  }, 6000);
}

// دالة عرض توست بسيط
function showToast(message) {
  // إزالة أي توست موجود سابقاً
  const oldToast = document.querySelector(".custom-toast");
  if (oldToast) oldToast.remove();

  const toast = document.createElement("div");
  toast.className = "custom-toast";
  toast.textContent = message;
  toast.style.position = "fixed";
  toast.style.bottom = "30px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%)";
  toast.style.backgroundColor = "#2c3e2f";
  toast.style.color = "#ffefcf";
  toast.style.padding = "12px 24px";
  toast.style.borderRadius = "60px";
  toast.style.fontSize = "1.1rem";
  toast.style.fontWeight = "bold";
  toast.style.zIndex = "1000";
  toast.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
  toast.style.borderRight = "5px solid #ffa559";
  toast.style.fontFamily = "inherit";
  toast.style.backdropFilter = "blur(8px)";
  toast.style.background = "rgba(30,50,30,0.95)";
  document.body.appendChild(toast);

  setTimeout(() => {
    if (toast) toast.style.opacity = "0";
    setTimeout(() => {
      if (toast && toast.remove) toast.remove();
    }, 400);
  }, 5000);
}

// دالة التعامل مع الضغط على الزر المتحرك
function onMovingClick(e) {
  e.preventDefault();
  showToast("نظم يا خول ودوس عالاخضر ❤✅");
  // جعله يهرب بشكل عشوائي في الصفحة
  if (movingBtnRef) {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const btnWidth = movingBtnRef.offsetWidth;
    const btnHeight = movingBtnRef.offsetHeight;
    const minX = 20;
    const maxX = windowWidth - btnWidth - 20;
    const minY = 20;
    const maxY = windowHeight - btnHeight - 20;
    const newLeft = Math.random() * maxX;
    const newTop = Math.random() * maxY;
    movingBtnRef.style.position = "fixed";
    movingBtnRef.style.left = Math.min(maxX, Math.max(minX, newLeft)) + "px";
    movingBtnRef.style.top = Math.min(maxY, Math.max(minY, newTop)) + "px";
  }
}

// الدالة الرئيسية لعرض الصفحة بالكامل
function renderPage() {
  const page = pagesData[currentPage];
  if (!page) return;

  // بناء هيكل HTML
  const html = `
            <div class="greeting-icon">🎁🎈🎊</div>
            <h1>  احنا بنحب مشامش ❤️</h1>
            <div class="question">
                <p>📢 ${page.question}</p>
            </div>
            <div class="buttons-area" id="buttonsArea" style="position: relative; min-height: 110px;">
                <button class="btn btn-fixed" id="fixedBtn">✅ ${page.fixedAnswer}</button>
                <button class="btn btn-moving" id="movingBtn">🏃‍♂️ ${page.movingAnswer}</button>
            </div>
            <div class="page-indicator" id="pageIndicator"></div>
            <div class="message-area">
                💫 صفحة ${currentPage + 1} من ${pagesData.length} 💫
            </div>
            <footer>✨ دوس عالاخضر احسنلك يسطي ✨</footer>
        `;

  appRoot.innerHTML = html;

  // استعادة المراجع
  buttonsAreaRef = document.getElementById("buttonsArea");
  fixedBtnRef = document.getElementById("fixedBtn");
  movingBtnRef = document.getElementById("movingBtn");

  if (!buttonsAreaRef || !fixedBtnRef || !movingBtnRef) return;

  // إعداد الزر المتحرك للهروب في كل الصفحة
  movingBtnRef.style.position = "fixed";
  movingBtnRef.style.zIndex = "9999";

  // إعادة تعيين موضع الزر المتحرك
  setTimeout(() => {
    if (movingBtnRef) {
      resetMovingButtonPosition();
      setupMovingButtonEscape();
    }
  }, 20);

  // إضافة مستمع ثابت للزر الثابت
  fixedBtnRef.addEventListener("click", (e) => {
    e.preventDefault();
    goToNextPage();
  });

  // إضافة مستمع للزر المتحرك
  movingBtnRef.addEventListener("click", onMovingClick);

  // تحديث مؤشر الصفحات (الدوائر)
  const indicatorContainer = document.getElementById("pageIndicator");
  if (indicatorContainer) {
    indicatorContainer.innerHTML = "";
    for (let i = 0; i < pagesData.length; i++) {
      const dot = document.createElement("span");
      dot.className = "dot";
      if (i === currentPage) dot.classList.add("active");
      indicatorContainer.appendChild(dot);
    }
  }

  // إعادة ضبط مستمع تغيير الحجم
  const resizeHandler = () => {
    if (movingBtnRef && movingBtnRef.style.position === "fixed") {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const btnWidth = movingBtnRef.offsetWidth;
      const btnHeight = movingBtnRef.offsetHeight;
      const minX = 20;
      const maxX = windowWidth - btnWidth - 20;
      const minY = 20;
      const maxY = windowHeight - btnHeight - 20;
      let currentLeft = parseFloat(movingBtnRef.style.left);
      let currentTop = parseFloat(movingBtnRef.style.top);
      if (isNaN(currentLeft)) currentLeft = minX;
      if (isNaN(currentTop)) currentTop = minY;
      currentLeft = Math.min(maxX, Math.max(minX, currentLeft));
      currentTop = Math.min(maxY, Math.max(minY, currentTop));
      movingBtnRef.style.left = currentLeft + "px";
      movingBtnRef.style.top = currentTop + "px";
    }
  };
  window.addEventListener("resize", resizeHandler);
  if (window._currentResizeHandler)
    window.removeEventListener("resize", window._currentResizeHandler);
  window._currentResizeHandler = resizeHandler;
}

// بدء التشغيل
renderPage();
