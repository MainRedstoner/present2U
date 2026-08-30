const messages = [
  "你不在的时候，我连看到好看的晚霞都会想：要是你也在就好了。",
  "上学要好好吃饭，别光顾着赶作业。想我的时候，就打开这一页。",
  "我在这里给你攒了好多好多想说的话，等你回来慢慢说。",
  "距离不是问题，反正我的心一直放在你那里。",
  "今天也有在想你，而且比昨天多一点点。",
  "如果你觉得累了，就看看这些字——它们会替我给你一个抱抱。",
];

let messageIndex = 0;
const typewriter = document.getElementById("typewriter");
const heartCountEl = document.getElementById("heart-count");
const heartBtn = document.getElementById("heart-btn");

function typeMessage(text) {
  typewriter.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    typewriter.textContent = text.slice(0, ++i);
    if (i >= text.length) clearInterval(timer);
  }, 40);
}

function showNextMessage() {
  const text = messages[messageIndex % messages.length];
  messageIndex++;
  typeMessage(text);
}

document.getElementById("letter-btn").addEventListener("click", showNextMessage);

let hearts = Number(localStorage.getItem("present2u-hearts") || 0);
heartCountEl.textContent = hearts;

heartBtn.addEventListener("click", () => {
  hearts++;
  localStorage.setItem("present2u-hearts", hearts);
  heartCountEl.textContent = hearts;

  // 简单的心跳反馈
  heartBtn.style.transform = "scale(1.2)";
  setTimeout(() => (heartBtn.style.transform = ""), 150);
});

showNextMessage();
