# Vibe Coding 作品集

[浏览作品集](https://decadeheart.github.io/vibe/) · [家庭 KTV 演示](https://decadeheart.github.io/vibe/ktv/) · [宠物时光机介绍](https://decadeheart.github.io/pet/)

![家庭 KTV 和宠物时光机](cover.jpg)

这是我和 Codex 一起做的两个小项目。

## 大猿的小屋 · 家庭 KTV

家里已经有音箱和电视，能不能用手机放伴奏，让朋友们自己点歌？[home-ktv](https://github.com/decadeheart/home-ktv) 用安卓手机播放伴奏，电脑通过 ADB 读取播放进度，歌词显示在大屏上。完整项目按 MIT 许可开源。

本仓库的 [无声演示](https://decadeheart.github.io/vibe/ktv/) 有三段专门写给演示的示例歌词。试着拖动进度、切歌，或送一朵花。演示只用浏览器内的计时器，不向真实房间发送操作，也不需要登录。实际房间在 [AI4Network](https://www.ai4network.xyz/ktv/)，播放依赖已连接的设备。

## 遇见你之前 · 宠物时光机

用照片想象猫狗的童年。[介绍页](https://decadeheart.github.io/pet/) 可以切换月龄，观看 5 秒 AI 短片。[介绍页源码](https://github.com/decadeheart/pet) 按 MIT 许可开源，生成服务、模型和部署配置不在开源范围内。

## 本地预览

在本仓库根目录执行以下命令，在浏览器访问 [本地首页](http://127.0.0.1:8080/) 或 [本地歌词演示](http://127.0.0.1:8080/ktv/)。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

站点使用原生 HTML、CSS 和 JavaScript，无需安装前端依赖。GitHub Pages 从 main 分支根目录发布。复用时记得修改页面内的规范链接、分享预览信息及项目地址。

## 许可范围

- 本仓库的介绍页 HTML、CSS、JavaScript 代码采用 [MIT 许可](LICENSE)。
- 项目名称、品牌、插画、AI 样片和分享图不包含在代码许可中。猫咪照片来自「遇见你之前」的演示样片。
- [Noto Serif SC](fonts/notoserifsc-OFL.txt)、[Noto Sans SC](fonts/notosanssc-OFL.txt) 和 [Playfair Display](fonts/playfairdisplay-OFL.txt) 的字体子集采用各自随附的 SIL Open Font License 1.1。
