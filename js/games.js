// 游戏数据：卡片墙上的每一张卡片都从这里来。
// 想加一个游戏：复制一组 { … }，改里面的文字，别忘了两组之间的逗号。
// 封面图放进 images/covers/，尺寸 300×450（2:3），再把路径写进 cover。
// 想调换顺序：把整组 { … } 剪切到别的位置。卡片的样子（HTML 结构）在 main.js 的 cardHTML 里，不用动。

// [ ] = 数组：一串排好队的东西，这里是 8 个游戏
// { } = 对象：一个游戏的资料卡，「名字: 值」一对一对地写
const games = [
  {
    title: "Inscryption",
    cover: "images/covers/inscryption.jpg",
    tags: "Deckbuilder · Horror",
    hook: "I sat down for a card game and walked away from a horror story that kept rewriting its own rules.",
    notes: [
      "Sacrificing cards to play stronger ones makes every card both a cost and a resource.",
      "The game breaks its own frame between acts, so learning the rules is part of the story."
    ],
    steal: "Use the rules themselves to tell the story."
  },
  {
    title: "Probably Stolen",
    cover: "images/covers/probably-stolen.jpg",
    tags: "Indie · TBD",
    hook: "A short game that stayed in my head long after I closed it.",
    notes: [
      "Placeholder: system observation.",
      "Placeholder: system observation."
    ],
    steal: "placeholder."
  },
  {
    title: "Citizen Sleeper",
    cover: "images/covers/citizen-sleeper.jpg",
    tags: "RPG · Narrative",
    hook: "Every morning I rolled my dice and decided what kind of person I could afford to be that day.",
    notes: [
      "Each day's dice are the action budget, and a worse body condition means worse dice.",
      "Progress clocks show every deadline on screen, so the pressure is always readable."
    ],
    steal: "Show time pressure as clocks the player can watch fill up."
  },
  {
    title: "Disco Elysium",
    cover: "images/covers/disco-elysium.jpg",
    tags: "RPG · Narrative",
    hook: "The best writing I have played; my own skills argued with me, and I loved losing those arguments.",
    notes: [
      "Skills speak as characters, so stats become voices in the dialogue.",
      "Failed checks open new scenes instead of ending them."
    ],
    steal: "Make failure a content path, not a dead end."
  },
  {
    title: "R.E.P.O.",
    cover: "images/covers/repo.jpg",
    tags: "Co-op · Horror",
    hook: "Pure co-op chaos: carrying one fragile vase down a hallway was scarier than any monster.",
    notes: [
      "Physics-based carrying turns every loot run into a team negotiation.",
      "Items lose value when they hit something, so moving carefully is the tension."
    ],
    steal: "Put value at risk during the trip, not only at the destination."
  },
  {
    title: "Zero Parades",
    cover: "images/covers/zero-parades.jpg",
    tags: "RPG · Espionage",
    hook: "A spy story where every conversation felt like a test I could quietly fail.",
    notes: [
      "Placeholder: system observation.",
      "Placeholder: system observation."
    ],
    steal: "placeholder."
  },
  {
    title: "Fortune 499",
    cover: "images/covers/fortune-499.jpg",
    tags: "Card Game · Storytelling",
    hook: "A game that turned luck into something I wanted to plan around.",
    notes: [
      "Placeholder: system observation.",
      "Placeholder: system observation."
    ],
    steal: "placeholder."
  },
  {
    title: "The Red Strings Club",
    cover: "images/covers/red-strings-club.jpg",
    tags: "Narrative · Simulation",
    hook: "I mixed drinks to change people's moods, then had to live with what they told me.",
    notes: [
      "Mixing a drink sets the customer's mood, which changes what they are willing to say.",
      "Choices are framed as ethical debates instead of good or evil."
    ],
    steal: "Let a crafting action change the tone of a conversation."
  }
];
