import type { Messages } from "./en";

export const zh: Messages = {
  meta: {
    title: "Woryx — 适用于 AI 智能体和脚本的浏览器自动化工具",
    description:
      "使用 Woryx 和 TypeScript 让 AI 智能体在浏览器中自动填写表单、跨系统核对数据，无需访问 API。通过会话回放检查每一步操作。",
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
    ticker: ["无头 CHROME", "TYPESCRIPT", "会话回放"],
    titleTop: "让 AI 智能体操作浏览器",
    titleBottom: "每一步都能回看",
    sub: "即使没有 API 访问权限，也能自动完成网页操作。智能体可以填写表单、跨系统核对数据，你可以通过会话回放查看它的每一步操作。",
    cta: "查看示例",
  },
  footer: {
    tagline: "面向 AI 智能体和脚本的浏览器自动化工具",
  },
  status: {
    shipped: "已发布",
    building: "开发中",
    next: "下一步",
  },
  capabilities: {
    "headless-chrome": {
      title: "在容器中运行 Chrome",
      text: "无需配置桌面环境或虚拟显示器，即可在服务器上运行 Chrome，使用熟悉的 DOM。",
    },
    otp: {
      title: "自动接收一次性验证码",
      text: "Woryx 将验证码直接交给运行中的脚本，无需手动输入即可完成登录。",
    },
    profiles: {
      title: "可迁移的浏览器配置",
      text: "将脚本从笔记本电脑迁移到服务器时，浏览器配置会保留平台、时区和 Canvas 设置。",
    },
    traces: {
      title: "会话回放",
      text: "智能体选错了商品？回放会话即可查看点击时的页面。JSONL 记录包含每个事件的时间戳。",
    },
    challenges: {
      title: "网站验证",
      text: "Woryx 识别验证页面并写入会话记录，方便你查看网站在哪一步要求验证。",
    },
    proxies: {
      title: "代理池与轮换",
      text: "为每个会话分配代理池，在脚本中设置轮换规则。",
    },
    concurrency: {
      title: "并行会话",
      text: "同时查询多个商品目录。设置并发上限，随时收集已完成的任务结果。",
    },
    api: {
      title: "Python SDK 和 HTTP API",
      text: "通过 Python 运行浏览器脚本，或从服务端发送 HTTP 请求。",
    },
  },
  roadmap: {
    eyebrow: "路线图",
    aria: "Woryx 路线图",
    titleTop: "现有功能",
    titleBottom: "与后续计划",
  },
  pricing: {
    eyebrow: "价格",
    aria: "Woryx 价格",
    titleTop: "从第一个脚本",
    titleBottom: "到团队部署",
    priceCustom: "价格面议",
    plans: {
      free: {
        tagline: "适合初次体验 SDK",
        features: [
          "1 个密钥",
          "Chrome 配置文件（不含浏览器模拟）",
          "自动更新",
        ],
      },
      pro: {
        tagline: "适合需要登录的自动化流程",
        features: [
          "包含 Free 的全部功能",
          "一次性验证码（OTP）登录",
          "Chrome 浏览器模拟",
        ],
      },
      enterprise: {
        tagline: "适合有特殊需求的团队",
        features: [
          "包含 Pro 的全部功能",
          "专属支持经理",
        ],
        optionsLabel: "可协商的服务",
        options: [
          "密钥数量和使用限额",
          "SDK 集成支持",
          "优先支持和响应时间（SLA）",
          "按需开发功能",
          "许可条款",
        ],
      },
    },
  },
  request: {
    eyebrow: "申请演示",
    titleTop: "你想让智能体",
    titleBottom: "在浏览器中做什么？",
    lede: "告诉我们一个具体任务。演示时，我们将一起了解智能体如何登录、采集数据，以及如何核对每一步操作。",
  },
  form: {
    email: "工作邮箱",
    emailPlaceholder: "you@company.com",
    company: "公司",
    companyPlaceholder: "你所在的公司",
    task: "你想让智能体或脚本完成什么任务？",
    taskPlaceholder: "例如，登录供应商平台，将各仓库的库存导出为 CSV。",
    consent: "我同意 Woryx 就此请求与我联系。",
    submit: "申请演示",
    doneTitle: "感谢——我们会就你的演示与你联系。",
    doneText:
      "同时，上方的 Example 完整演示了同一流程：一次性验证码登录、目录搜索、CSV 导出。",
  },
};
