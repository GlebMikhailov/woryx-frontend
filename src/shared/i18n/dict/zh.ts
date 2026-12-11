import type { Messages } from "./en";

export const zh: Messages = {
  meta: {
    title: "Woryx —— 能把活干完的浏览器自动化",
    description:
      "用代码驱动的无头 Chrome：一次性验证码直接进入运行中的场景，指纹配置迁移到另一台主机依然有效，每个会话都会留下可回放的 trace。",
  },
  header: {
    navLabel: "站点",
    docs: "文档",
    pricing: "价格",
    community: "社区",
    login: "登录",
    language: "语言",
  },
  hero: {
    ticker: ["无头 CHROME", "OTP 透传", "会话 TRACE"],
    titleTop: "浏览器自动化",
    titleBottom: "把活干完。",
    sub: "默认反检测：机器人防护不再是问题。",
    cta: "申请演示",
  },
  footer: {
    tagline: "无头 Chrome，用代码驱动",
  },
  status: {
    shipped: "已发布",
    building: "开发中",
    next: "下一步",
  },
  capabilities: {
    "headless-chrome": {
      title: "没有窗口的 Chrome",
      text: "与真实浏览器相同的渲染管线、相同的 DOM——只是屏幕上什么都不显示。没有显示服务器，没有虚拟帧缓冲，也没有需要在两次运行之间维持的桌面会话。一个场景能装进你能租到的最便宜的容器，而部署它只是启动一个进程，而不是一台外接显示器的机器。",
    },
    otp: {
      title: "OTP 与 SMS 透传",
      text: "验证码直接进入运行中的场景，登录在无人值守时也能完成。没有旁路轮询邮箱，也没有等人从手机上读出六位数字：会话请求验证码、拿到它，然后继续进入下一个页面。",
    },
    profiles: {
      title: "可迁移的指纹配置",
      text: "平台、时区和 canvas 绑定在配置上而非机器上——迁移到另一台主机，一切保持不变。同一个身份在笔记本、CI 运行器和租用的服务器之间保留自己的历史，所以改期的运行不会看起来像一台从未见过的设备。",
    },
    traces: {
      title: "会话 trace",
      text: "每次运行都会写入 JSONL trace，出问题的会话用来回放，而不是拿来争论。每个事件一行，各有自己的时间戳：读取了什么、点击了什么、那一刻页面是什么样子。把文件附到工单上，无需录屏就能复现故障。",
    },
    challenges: {
      title: "反爬验证处理",
      text: "识别并驱动完成托管式验证和中间页——而不是 sleep 一下碰运气。场景不会因为出现验证而分支；运行只是在验证的另一侧继续，而 trace 会记录它通过了哪一个。",
    },
    proxies: {
      title: "代理池与轮换",
      text: "按会话独立出口 IP，轮换策略直接声明在需要它的场景旁边。代理池命名一次、处处复用，因此上百个会话不会意外地从同一个出口地址离开——而被封的代理会自动退出轮换，无需重新部署。",
    },
    concurrency: {
      title: "并行会话",
      text: "一个工作流同时驱动多个浏览器，并发上限和重试机制处理失败。上限只是运行中的一个数字，而不是需要有人看管的队列：把同一个场景铺开到你负担得起的会话数上，并在结果陆续到达时收集它们。",
    },
    api: {
      title: "Python SDK 与 HTTP API",
      text: "同一套场景可以从 Python 调用，也可以在没有多余 Node 运行时的地方走纯 HTTP。一种行为，三个入口——TypeScript SDK、Python 客户端，以及一条你能从命令行发出的请求——因此场景始终是你只写一次的那部分。",
    },
  },
  roadmap: {
    eyebrow: "路线图",
    aria: "Woryx 路线图",
    titleTop: "难的部分已经完成。",
    titleBottom: "接下来是这些。",
    tabDescription: "描述",
    tabCode: "代码",
    sketch: "拟议的 API——其形态仍可能变化。",
  },
  pricing: {
    eyebrow: "价格",
    aria: "Woryx 价格",
    titleTop: "三档方案。",
    titleBottom: "数字稍后公布。",
    lede: "价格和限额尚未公布。没有标注的行即已上线；「开发中」和「下一步」的含义与上方路线图一致。",
    priceTba: "价格待定",
    plans: {
      free: { tagline: "涵盖今天已发布的一切。" },
      pro: {
        tagline: "在 Free 之上增加反爬处理和你自己的出口 IP。",
        inherits: "包含 Free 的全部功能，另有",
      },
      scale: {
        tagline: "同时运行多个浏览器，任意运行时均可驱动。",
        inherits: "包含 Pro 的全部功能，另有",
      },
    },
  },
  request: {
    eyebrow: "申请演示",
    titleTop: "带上你自己的场景。",
    titleBottom: "我们从头到尾跑一遍。",
    lede: "告诉我们你在自动化什么，我们会陪你一起走一遍——登录、目录、导出，以及那些通常会出问题的环节。",
  },
  form: {
    email: "工作邮箱",
    emailPlaceholder: "you@company.com",
    company: "公司",
    companyPlaceholder: "你所在的公司",
    task: "你想自动化什么？",
    taskPlaceholder: "登录流程、目录导出、价格监控……",
    consent: "我同意 Woryx 就此请求与我联系。",
    submit: "申请演示",
    doneTitle: "感谢——我们会就你的演示与你联系。",
    doneText:
      "同时，上方的 Example 完整演示了同一流程：一次性验证码登录、目录搜索、CSV 导出。",
  },
};
