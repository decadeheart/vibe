# Vibe Coding 作品集

[浏览作品集](https://decadeheart.github.io/vibe/) · [家庭 KTV 演示](https://decadeheart.github.io/vibe/ktv/) · [宠物时光机介绍](https://decadeheart.github.io/pet/) · [食标通样例](https://decadeheart.github.io/vibe/ocr/) · [AI4Network 主站介绍](https://decadeheart.github.io/vibe/hub/)

![家庭 KTV、宠物时光机、食标通与 AI4Network 科研主站](cover.jpg)

从客厅里的 KTV 到科研主站，这是我和 Codex 一起做的四个网页。

## 大猿的小屋 · 家庭 KTV

家里已经有音箱和电视，能不能用手机放伴奏，让朋友们自己点歌？[home-ktv](https://github.com/decadeheart/home-ktv) 用安卓手机播放伴奏，电脑通过 ADB 读取播放进度，歌词显示在大屏上。完整项目按 MIT 许可开源。

本仓库的 [无声演示](https://decadeheart.github.io/vibe/ktv/) 有三段专门写给演示的示例歌词。试着拖动进度、切歌，或送一朵花。演示只用浏览器内的计时器，不向真实房间发送操作，也不需要登录。实际房间在 [AI4Network](https://www.ai4network.xyz/ktv/)，播放依赖已连接的设备。

## 遇见你之前 · 宠物时光机

用照片想象猫狗的童年。[介绍页](https://decadeheart.github.io/pet/) 可以切换月龄，观看 5 秒 AI 短片。[介绍页源码](https://github.com/decadeheart/pet) 按 MIT 许可开源，生成服务、模型和部署配置不在开源范围内。

## 食标通 · 日本食品标签助手

[中日对照样例](https://decadeheart.github.io/vibe/ocr/) 用一盒虚构的牛奶展示常见的日文标签。切换语言只改变页面显示，不会上传图片、调用识别接口或消耗次数。

识别自己的包装照片需要打开独立的[食标通网站](https://ocr.ai4network.xyz/)并登录。免费账户每天可识别 1 次，日本时间零点更新。服务暂时不可用时，仍可查看介绍页中的样例。本仓库只包含静态介绍和样例，不包含食标通服务代码。

## AI4Network · 科研主站

[AI Research Hub](https://www.ai4network.xyz/) 把 AI 资讯、论文和科研资源放在一个可按类别和关键词筛选的目录里。我也在这里写文献管理笔记，整理自己做的工具和社区里的 Vibe Coding 案例。

[主站介绍页](https://decadeheart.github.io/vibe/hub/) 提供四个公开栏目的直达链接。这个仓库只包含静态介绍页，不包含主站的源代码、聚合内容或部署配置。

## 本地预览

在本仓库根目录执行以下命令，在浏览器访问 [本地首页](http://127.0.0.1:8080/)、[本地歌词演示](http://127.0.0.1:8080/ktv/)、[本地标签样例](http://127.0.0.1:8080/ocr/) 或 [本地主站介绍](http://127.0.0.1:8080/hub/)。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

站点使用原生 HTML、CSS 和 JavaScript，无需安装前端依赖。GitHub Pages 从 main 分支根目录发布。复用时记得修改页面内的规范链接、分享预览信息及项目地址。

## 许可范围

- 本仓库的介绍页 HTML、CSS、JavaScript 代码采用 [MIT 许可](LICENSE)。
- 项目名称、品牌、插画、AI 样片和分享图不包含在代码许可中。猫咪照片来自「遇见你之前」的演示样片。
- [Noto Serif SC](fonts/notoserifsc-OFL.txt)、[Noto Sans SC](fonts/notosanssc-OFL.txt) 和 [Playfair Display](fonts/playfairdisplay-OFL.txt) 的字体子集采用各自随附的 SIL Open Font License 1.1。
