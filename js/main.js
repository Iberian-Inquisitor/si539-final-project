// 卡片翻转：点按钮，在「玩家视角」正面和「策划视角」背面之间切换

// ① 函数：把「翻一张卡片」要做的几件事打包起来，起名叫 setFlipped。
//    单张翻转和全部翻转都调用它，同样的代码只写一遍。
//    card = 要翻的那张卡片；flipped = true 翻到背面，false 翻回正面
function setFlipped(card, flipped) {
  // 加上或去掉 is-flipped 类，真正的转动交给 CSS
  card.classList.toggle("is-flipped", flipped);

  // 更新按钮状态，读屏器会念出「已按下 / 未按下」，CSS 也靠它换按钮颜色
  card.querySelector(".flip-button").setAttribute("aria-pressed", flipped);

  // 看不见的那一面设成 inert：键盘 Tab 不进去，读屏器也不会读到
  card.querySelector(".card-front").inert = flipped;
  card.querySelector(".card-back").inert = !flipped;
}

// ② 单张翻转：每张卡片自己的「Designer notes」按钮
const flipButtons = document.querySelectorAll(".flip-button");

flipButtons.forEach(function (button) {
  const card = button.closest(".card");

  // 先给按钮补上游戏名：读屏器会念「Designer notes: Inscryption」，
  // 而不是 8 个一模一样的「Designer notes」
  const title = card.querySelector("h2").textContent;
  button.setAttribute("aria-label", "Designer notes: " + title);

  button.addEventListener("click", function () {
    // 现在是正面就翻到背面，是背面就翻回正面
    const isFlipped = card.classList.contains("is-flipped");
    setFlipped(card, !isFlipped);
  });
});

// ③ 全部翻转：工具栏上的「Flip all cards」按钮
const flipAllButton = document.querySelector(".flip-all-button");

flipAllButton.addEventListener("click", function () {
  // 按钮现在没按下 → 这次把所有卡片翻到背面；已按下 → 全部翻回正面
  const flipAll = flipAllButton.getAttribute("aria-pressed") !== "true";
  flipAllButton.setAttribute("aria-pressed", flipAll);

  // 对每一张卡片调用同一个函数
  document.querySelectorAll(".card").forEach(function (card) {
    setFlipped(card, flipAll);
  });
});
