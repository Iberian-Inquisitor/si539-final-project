// main.js 做两件事：先根据 games.js 的数据生成卡片，再让卡片能翻转。
// 顺序很重要：卡片得先出现在页面上，后面的代码才找得到它们的按钮。

// ===== 第一部分：用数据生成卡片 =====

// ⓐ 模具：给它一个游戏的资料（game），它返回一张卡片的 HTML 文字。
//    反引号 ` ` 包起来的是「模板字符串」，里面的 ${…} 会被换成真正的值，
//    比如 ${game.title} 会变成 "Inscryption"
//    卡片结构和以前手写在 index.html 里的一模一样：
//    article.card → card-faces（两面叠在一起，翻转时转它）→ card-front 正面 + card-back 背面（一开始 inert）；
//    翻转按钮在 card-faces 外面，不跟着转。
//    封面现在是一块写着 COVER 的占位色块（aria-hidden：读屏器跳过它，标题已经说了是哪个游戏）；
//    以后有真封面图，把这个 div 换回 <img class="card-cover" src="…" alt="">
function cardHTML(game) {
  // 策划笔记有好几条：每一条套上 <li></li>，再用 join("") 首尾相接拼成一整段
  const notesHTML = game.notes.map(function (note) {
    return `<li>${note}</li>`;
  }).join("");

  return `
    <li>
      <article class="card">
        <div class="card-faces">
          <div class="card-front">
            <div class="card-cover card-cover-placeholder" aria-hidden="true">Cover</div>
            <div class="card-info">
              <h2>${game.title}</h2>
              <p class="card-tags">${game.tags}</p>
              <p class="card-hook">${game.hook}</p>
            </div>
          </div>
          <div class="card-back" inert>
            <h3>Designer notes</h3>
            <ul>${notesHTML}</ul>
            <p><strong>What I'd steal:</strong> ${game.steal}</p>
          </div>
        </div>
        <button class="flip-button" type="button" aria-pressed="false" aria-label="Designer notes: ${game.title}">Designer notes</button>
      </article>
    </li>`;
}

// ⓑ 盖章：games.map(cardHTML) 把 8 个游戏各压一次模具，得到 8 段 HTML；
//    join("") 把它们拼成一整段，再一次性放进卡片墙 <ul> 里面
document.querySelector(".game-list").innerHTML = games.map(cardHTML).join("");

// ===== 第二部分：卡片翻转。点按钮，在「玩家视角」正面和「策划视角」背面之间切换 =====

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

  // （按钮的 aria-label 已经在模具里写好了，读屏器会念「Designer notes: Inscryption」，
  //   不再需要这里另外补）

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
