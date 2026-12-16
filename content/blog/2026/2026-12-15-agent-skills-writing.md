---
date: 2026-12-15T10:00:00+08:00
title: Agent Skills 撰写技巧：告诉模型「做什么」，并解释「为什么」
author: Jn
categories: 工作
tags:
  - AI
  - Agent
  - Skills
---

写 Agent Skills（SKILL.md）的时候，一个反复被验证有效的措辞技巧是：**告诉模型什么是对的，并解释为什么**——而不是简单地说「不要 xxx」。本文整理几个来自官方文档和大型模型厂商的权威依据。

### 1 技巧本身

对比两种写法：

```markdown
# 差：只给否定禁令
不要使用 python 来编辑图片。

# 好：给出正确行为 + 原因
使用 imagegen 工具生成或编辑图片，因为它专门处理过图片质量与格式转换；
python 脚本处理图片容易引入格式与压缩问题，除非用户明确要求，否则不要用。
```

差别在两点：

1. **正面指令优先**。否定式指令（「不要做 X」）没有告诉模型应该做什么，模型只知道要避开什么，却可能绕到另一个你没禁止的路上去。给出目标行为，模型才有一个明确的「吸引子」。
2. **解释 why**。模型是语言模型，指令中的理由会被当作上下文参与推理。写清楚原因，模型在面对你没预料到的边缘情况时，能根据理由自行推断出正确的做法，而不是机械地套用规则。

### 2 权威依据

#### OpenAI：官方提示词工程指南

OpenAI 在 [OpenAI Cookbook: Prompt engineering guide](https://cookbook.openai.com/examples/openai_prompt_engineering_guide) 中给出了明确建议：

> **Do: Be specific. Say what to do, rather than what not to do.**
> 具体一点：告诉模型要做什么，而不是不要做什么。

即，与其写「不要使用不正式的语气」，不如写「使用正式的语言，并给出引用来源」。正面指令给模型一个明确的终点；否定式禁令只留下一个要避开的坑，却不指明方向。

#### Anthropic：Claude 模型最佳实践

Anthropic 的 [Claude Model Usage & Prompting Best Practices](https://docs.cdp.ai/en/knowledge/claude-model-usage-prompting-best-practices) 同样强调：与其告诉模型不要做某事，不如说该做什么。例如：

> Instead of: "DO NOT use emates emojis"
> Try: "When writing code or Markdown examples, use straight quotes rather than emoji or fancy tokens."

Anthropic 在工程博客 [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) 里也提醒：**给出清晰的方向（north star），而不是死板的规则**。死板的规则容易在边界情况下被模型「钻空子」或产生意外副作用，而写清楚意图和原因，模型能更好地泛化。

#### 认知语言学的旁证

这个技巧并非 AI 独有，它有语言学基础。心理语言学的「讽刺性反弹」（ironic rebound，又称 pink elephant 效应）研究发现，否定指令会先激活被否定概念的心智表征——你说「不要想粉色的大象」，脑子里出现的恰恰是粉色大象。对语言模型同样成立：「不要 xxx」这个短语本身就把 xxx 送进了上下文，反而提升了它出现的权重。

### 3 在 Skills 里怎么用

1. **把禁令翻译成目标行为**：「不要用 rm 删除文件」→「删除前先确认路径，优先用可恢复的方式（移到回收目录、git 管理的内容直接依赖版本控制）」。
2. **关键规则附一句 why**：模型在边缘情况下会根据理由自行判断，这比穷举所有禁令更稳健。
3. **禁令不是不能用**：涉及安全红线（如永不输出密钥）时，简短直接的全局禁令仍然必要，但同样值得补一句原因，降低被模型「创造性绕过」的概率。

### 参考

- [OpenAI Cookbook: Prompt engineering guide](https://cookbook.openai.com/examples/openai_prompt_engineering_guide)
- [Anthropic: Claude Model Usage & Prompting Best Practices](https://docs.cdp.ai/en/knowledge/claude-model-usage-prompting-best-practices)
- [Anthropic Engineering: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- Wegner, D. M. (1987). *Ironic processes of mental control.* Psychological Review, 94(1), 34-52.（讽刺性反弹 / ironic process theory）
