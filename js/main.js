// 卡片翻转：点按钮，在「玩家视角」正面和「策划视角」背面之间切换

// 1. 找到页面上所有的翻转按钮
const flipButtons = document.querySelectorAll(".flip-button");

// 2. 对每一个按钮，都装上「被点击时要做的事」
flipButtons.forEach(function (button) {
  // 0. 先给按钮补上游戏名：读屏器会念「Designer notes: Limbus Company」，
  //    而不是 28 个一模一样的「Designer notes」
  const title = button.closest(".card").querySelector("h2").textContent;
  button.setAttribute("aria-label", "Designer notes: " + title);

  button.addEventListener("click", function () {
    // 3. 找到这个按钮所在的那张卡片
    const card = button.closest(".card");

    // 4. 切换 is-flipped 类：没有就加上（翻到背面），有就去掉（翻回正面）
    //    toggle 会顺便告诉我们切换后的结果：true = 现在是背面，false = 现在是正面
    const isFlipped = card.classList.toggle("is-flipped");

    // 5. 更新按钮状态，读屏器会念出「已按下 / 未按下」，CSS 也靠它换按钮颜色
    button.setAttribute("aria-pressed", isFlipped);

    // 6. 看不见的那一面设成 inert：键盘 Tab 不进去，读屏器也不会读到
    card.querySelector(".card-front").inert = isFlipped;
    card.querySelector(".card-back").inert = !isFlipped;
  });
});
