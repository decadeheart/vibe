// This demo uses original lines, a local clock and no network or audio.
const tracks = [
  {title: "窗外的星光", lines: [
    "把沙发推到一旁", "今晚客厅就是舞台", "一人一句唱到天亮",
    "把灯光再调暗一点", "让窗外星光也进来", "替我们唱最后一行"
  ]},
  {title: "末班电车", lines: [
    "沿着河走到旧车站", "雨把月亮揉成了两半", "末班电车开得很慢",
    "我们靠窗坐在左边", "把整座城的灯数完", "刚好到了你家门前"
  ]},
  {title: "夏日来信", lines: [
    "风从半开的窗吹过来", "明信片落在窗台", "你说蝉声也有节拍",
    "柠檬汽水冰得刚好", "留给夏天一个座位", "等你推开门走进来"
  ]}
];
const get = id => document.getElementById(id);
const toggle = get("toggle");
const seek = get("seek");
const secondsPerLine = 4;
let song = 0;
let position = Number(seek.value);
let frame = null;
let startedAt = 0;
let lastLine = "";
let flowerTimer;

function time(seconds) {
  return "00:" + String(Math.floor(seconds)).padStart(2, "0");
}
function render() {
  const {title, lines} = tracks[song];
  const duration = secondsPerLine * lines.length;
  const i = Math.min(lines.length - 1, Math.floor(position / secondsPerLine));
  if (lastLine !== song + "-" + i) {
    get("title").textContent = title;
    get("previous").textContent = lines[i-1] || "";
    get("active").textContent = lines[i];
    get("next").textContent = lines[i+1] || "";
    get("total").textContent = time(duration);
    lastLine = song + "-" + i;
  }
  get("elapsed").textContent = time(position);
  seek.max = duration;
  seek.value = position;
  seek.style.setProperty("--filled", (position / duration * 100) + "%");
  seek.setAttribute("aria-valuetext", time(position));
}
function nextSong() {
  song = (song + 1) % tracks.length;
  position = 0;
  startedAt = performance.now();
  render();
}
function tick(now) {
  position = Math.max(0, (now - startedAt) / 1000);
  if (position >= Number(seek.max)) nextSong();
  else render();
  frame = requestAnimationFrame(tick);
}
function play(on) {
  if (frame !== null) cancelAnimationFrame(frame);
  frame = null;
  if (on) {
    startedAt = performance.now() - position * 1000;
    frame = requestAnimationFrame(tick);
  }
  toggle.classList.toggle("playing", on);
  toggle.setAttribute("aria-label", on ? "暂停演示" : "播放演示");
}
toggle.addEventListener("click", () => play(frame === null));
get("skip").addEventListener("click", nextSong);
seek.addEventListener("input", () => {
  position = Number(seek.value);
  startedAt = performance.now() - position * 1000;
  render();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) play(false);
});
get("flower").addEventListener("click", () => {
  clearTimeout(flowerTimer);
  const bloom = get("bloom");
  bloom.textContent = "✿  你送出了一朵花";
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && bloom.animate) {
    bloom.animate([{transform:"translateY(10px)",opacity:0},{transform:"translateY(0)",opacity:1}], {duration:260});
  }
  flowerTimer = setTimeout(() => { bloom.textContent = ""; }, 2200);
});
render();
get("console").hidden = false;
