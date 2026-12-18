const copyLink = document.querySelector("#copy");
const toast = document.querySelector("#message");
let timer;
copyLink.addEventListener("click", async () => {
  const url = document.querySelector('[rel="canonical"]').href;
  try {
    await navigator.clipboard.writeText(url);
    clearTimeout(timer);
    toast.textContent = "页面链接已复制";
    timer = setTimeout(() => { toast.textContent = ""; }, 2400);
  } catch {
    window.prompt("选中链接即可复制", url);
  }
});
copyLink.hidden = false;
