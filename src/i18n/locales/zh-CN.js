export default {
  common: {
    save: '保存',
    delete: '删除',
    close: '关闭',
    edit: '编辑',
    cancel: '取消',
    confirm: '确认',
    continue: '继续',
    stop: '停止',
    copy: '复制',
    paste: '粘贴',
    refresh: '刷新',
    examples: '示例',
    instructions: '说明',
    dialog: '对话',
    newMessage: '新消息',
    controlParameter: '控制参数',
    errorMessages: '错误信息',
    advancedControl: '高级控制'
  },
  footer: {
    feedback: '发现问题或有建议？'
  },
  controlParameter: {
    model: '模型',
    temperature: '采样温度',
    maxTokens: '最大生成长度',
    topLogprobs: '候选词数量',
    apiCompatibility: 'API 兼容性',
    test: '测试',
    compatibilityTestResult: 'onPanda API 兼容性测试结果',
    refreshModelList: '刷新模型列表',
    editLocalStorageApiConfigs: '自定义 API 配置',
    editLocalStorageApiConfigsInstructions: `
- 将您自己的 API 接入 onPanda
- 推荐点击 example 中的 \`🤖 browser-agent\` 让 agent 来帮你配置 API
  - 也可以把 [onpanda-docs/SKILL.md](https://raw.githubusercontent.com/on-panda/browser-agent-skills/main/skills/onpanda-docs/SKILL.md) 和您的需求丢给其它 agent 来帮忙配置
- 支持 JSON5 格式（一种宽泛的 JSON 格式）
- 外层必须是数组
- 示例配置：
\`\`\`js
[
    { // openAI chat completion API 格式
      "client_config": {
          "base_url": "https://vllm-test-api.diyer22.com/v1",
          "api_key": "your_api_key",
          "extra_headers": {},  // 可选的自定义请求 headers
      },
      "chat_config": {  // chat completion 请求的参数
          // 若未指定 model，则会自动访问 /models 接口获取模型列表
          "model": "Qwen/Qwen3-30B-A3B-Instruct-2507",
          "top_logprobs": 20,  // 候选词数量，为 0 则关闭 logprobs 功能
          // ... 支持其他任何请求参数
      },
      // 以下为非必填项：
      "endpoint_name": "example",  // API 别名
      "tag_name": "custom",  // 在 onPanda UI 上添加模型快捷标签
      "low_priority": false,  // 是否为低优先级。将排在模型列表中最后，被匹配的优先级也最低
      // "response_template": { "name_or_path": "Qwen/Qwen3.6-35B-A3B" },  // 可选的响应模板以支持带 reasoning 和 tool_calls 的续写功能
      // "api_protocol": { "protocol": "anthropic", "endpoint": "messages" },  // onPanda 还支持 OpenAI Responses、claude 和 gemni 的 API 协议
    },
    // { ... } 另一个 API 配置
]
\`\`\`
- 可以从 \`高级控制\` -> \`Current API config JSON\` 中查看当前 API 的配置
    - 注意：这里看到的配置是加入了默认配置后的最终版本

**隐私声明：**
- 自定义 API 配置文件存储在您的浏览器本地（localStorage）
- 使用自定义 API 配置时，onPanda 会通过您的浏览器直接向 API 发起请求，不会上传到任何第三方服务器


**补充信息 for agent:**
- onPanda 当前支持的模型族和匹配规则维护在 [responseTemplates/index.js](https://github.com/on-panda/on-panda/blob/main/src/utils/responseTemplates/index.js) （可以附上这个链接咨询 agent 支持哪些模型）
- 如果没有配置 \`response_template\`，而 \`chat_config.model\` 看起来像官方模型名或 Hugging Face 仓库名，onPanda 会尝试自动匹配已支持的模板。通过 Current API config JSON 来确定是否匹配上
- api_protocol 相关的内容在 [apiProtocols/index.js](https://github.com/on-panda/on-panda/blob/main/src/utils/apiProtocols/index.js)

`.replaceAll('{', '&#123;').replaceAll('}', '&#125;')
  },
  userMessages: {
    waiting: '等待中...',
    copied: '已复制',
    copyFailed: '复制失败',
    pasteManually: '读取剪贴板失败，请手动粘贴。',
    responseRefreshed: '响应概率已刷新',
    modelsRefreshed: '模型列表刷新完成',
    noPromptLogprobs: '当前模型不支持 prompt_logprobs，请更换其它模型',
    dropFilesHere: '拖放 *.panda*.json、*.chat*.json 或者任何本地文件或文件夹到这里！',
    localFilesUploadTip: '单独上传一个匹配的文件即可载入数据。其他文件和文件夹会共享给 browserAgent；默认不申请写权限，仅对文件夹、代码/配置文件、Markdown 和纯文本申请',
    localFilesReadOnly: '有 {count} 个文件或文件夹未获得写权限，已按只读方式共享。',
    directoryPickerUnavailable: '当前浏览器不支持直接选择文件夹，请将文件夹拖放到页面中。',
    openAnnotatorPanel: '打开标注面板',
    waitingForModel: '请求，正在等待模型响应：',
    clickSendButton: '➡️ 请点击生成按钮'
  },
  localMcp: {
    safariUnsupportedTitle: '请使用桌面版 Chrome 连接本地 MCP',
    safariUnsupportedMessage: 'Safari 和 iOS 浏览器会阻止 HTTPS 页面连接本地 HTTP MCP server。请使用桌面版 Chrome 或 Firefox 使用该功能。'
  },
  tooltips: {
    dialogKeyHint: `对话标签页说明：
1. 鼠标点击标签，切换至对应对话
2. 也可以使用左右方向键切换对话
3. 绿色小圆点表示对应对话是良好对话
4. 蓝色小圆点表示对应对话的答复是新生成的，而不是基于续写的`,
    saveData: '保存数据',
    previousModification: '上一个修改',
    nextModification: '下一个修改',
    deleteDialog: '删除当前对话',
    eraseDialog: '彻底删除当前对话',
    clearAndReset: '清空并重置整条数据',
    restoreDialog: '恢复当前对话',
    uploadFile: '上传本地文件（可多选）',
    uploadFolder: '选择文件夹',
    downloadFile: '下载为 panda.json 文件',
    downloadWithCandidates: '包含候选',
    cleanUI: '简洁界面（阅读模式）',
    continueGenerating: '继续生成',
    stopGenerating: '停止生成',
    stopAgenticLoop: '运行中，要停吗？',
    regenerate: '重新生成',
    modelTagClick: '1. 单击标签切换模型；双击标签切换模型并重新生成。\n2. 如果按住 `Ctrl/Cmd` 键并点击或者用鼠标中键点击，将打开新窗口并用对应模型重新生成',
    stream: '部分 API 供应商对流式（stream）模式的支持不够完善，可能导致续写或 top_logprobs 功能出现异常。遇到这类问题时，可以尝试关闭 stream。',
    testOnPandaCompatibility: '检查当前 API 及模型与 onPanda 所需特性的兼容性。\n各个参数的作用见 [API 兼容性文档](https://github.com/on-panda/on-panda-docs/blob/main/content/zh-cn/API_compatibility.md)。\n推荐打开 F12，在 Console 中查看测试请求及日志。',
    refreshTokenProb: '更新词组概率和候选',
    dblclickToPasteAndRefresh: '或双击',
    pasteAndRefresh: '粘贴并更新',
    copyResponse: '点击复制',
    orDoubleClickTo: '或双击',
    duplicateWindow: '复制窗口',
    forceRequireApproval: '覆盖工具自身的 require_approval：always 要求每次审批，never 自动允许，null 使用工具原本的设置。'
  },
  toolCallControl: {
    title: '工具调用控制',
    pendingTools: '待处理工具',
    approvalRequired: '需要审批的工具',
    run: '运行',
    reject: '拒绝',
    rejectConfirm: '确定',
    guide: 'Guide',
    rejectGuidancePlaceholder: '用于指导模型的可选消息',
    retry: '再来',
    calling: '正在调用工具',
    callingLabel: '调用',
    unreadyTools: '以下工具当前无法运行',
    autoApproveRunNumLabel: '自动批准运行次数',
    autoApproveStatus: '自动批准',
  },
  placeholders: {
    submitEnter: '提交: `↵`; 换行: `shift+↵`',
  },
  annotator: {
    annotatorPanel: '标注面板',
    isGood: '是否良好',
    isGoodTooltip: '最后一次助手的回复是否良好？',
    defaultChoice: '如果没有被标注，对于最新对话默认为"Y"，否则默认为"N"',
    noChoiceMade: '没有被标注',
    latestDialogDefault: '由于这是最新的对话，所以默认为"Y"',
    notLatestDialogDefault: '由于这不是最新的对话，所以默认为"N"',
    currentDialogJson: '当前对话 JSON',
    tokens: '令牌',
    dialogLevel: '当前对话 / 当前标注',
    notSavedYet: '尚未保存',
    pandaTreeJson: '标注 JSON 预览',
    title: '标题',
    uploadFile: '上传文件',
    updateTime: '更新时间',
    description: '描述',
    comment: '评论'
  },
  chatMessage: {
    emptyMessageIgnored: '空内容会被忽略',
    renderedMarkdown: '格式渲染:',
    contentExamplesHint: '示例 · 点击对应 prompt 测试。',
    clear: '清空',
    delete: '删除该对话',
    send: '生成',
    ctrlEnter: 'ctrl+enter'
  },
  dialogPanel: {
    promptLogprobsTooltip: '更新词组概率后，可查看整条 prompt 的 logprobs 可视化（chat templates）',
    promptVisualizationLabel: '整条 prompt 可视化 🪄'
  },
  toolManagePanel: {
    configs: '配置',
    candidate: '候选',
    loaded: '已加载',
    empty: '空'
  },
  annotationUi: {
    projectName: '项目',
    next: '下一个',
    delete: '删除',
    save: '保存',
    noFiles: '没有找到 panda JSON 文件',
    missingFile: '不存在的 panda JSON：{id}',
    saveSuccess: '保存成功',
    deleteEmpty: '已删除，列表为空'
  },
  header: {
    usage: '使用说明',
    readIntroduction: '**请先看[介绍]({url})**',
    basicFeatures: '基本功能',
    advancedFeatures: '高级功能',
    beginnerTips: '新手提示',
    asDataAnnotator: '作为标注工具',
    asWritingTool: '作为写作工具',
    asDrivingMode: '作为模型 API',
    dataAnnotatorDesc: 'Token-level 标注，提高数据效率，开启 reasoning 新范式。',
    writingToolDesc: '为大语言模型写作提供精确的字符级控制。',
    drivingModeDesc: '你将伪装成 API，在指导模型完成任务的同时收获标注数据。',
    instruction: `
### onPanda 使用说明：
**基本功能**
- 概率可视化：模型回复由一个一个的词组组成，词组底部的颜色代表模型输出该词组的概率，绿色代表概率高，红色代表概率低
- 候选续写：将鼠标悬停在回复文本上可查看候选词组，点击任意候选词组，模型会基于该词组续写回答
- 双击修改：可以双击词组对其修改，随后模型会基于修改后的内容续写回复

**图片功能**
- 输入框可以直接粘贴图片、音频和视频
- 单击图片会放大/缩小图片，双击图片会打开图片
- 注意：只有特定的模型才支持图片输入功能

**上手建议：**
- 可随意尝试任何按钮，按钮大都自带提示说明
- 建议依次点击下方的所有示例来感受 onPanda 的用法

**标注要求**
- 若您使用 onPanda 不是为了标注数据，可忽律这一部分
- 角色信息：system 是系统指令，user 是用户消息，assistant 是模型回复
- 尽可能用“候选续写”，如果候选词组中没有合适的词组，再考虑“双击修改”问题词组
- 请删掉非标注相关的历史对话后再保存

**进阶功能**
- 选中改写：可以选中一段文本进行改写，改写后的文字会有蓝色背景标记
- 候选词组：
  - 在候选词组上点击鼠标 \`右键\` 或 \`Ctrl/Cmd + 点击\`，将用候选词组替换当前词组
  - 在候选词组上点击鼠标 \`中键\` 或 \`Alt + 点击\`，会复制候选词组到剪贴板
`,
  },
  selectedTextPanel: {
    editSelection: '编辑选中内容',
    improveByAI: '(WIP) AI 改进',
    explainByAI: '(WIP) AI 解释',
    regenerateSelection: '(WIP) 重新生成所选内容',
    editSelectionTextPlaceholder: '编辑选中内容',
    confirmEditSelection: '确认修改',
    instructionForAIImprovePlaceholder: '(WIP) AI 改进指令',
    noChangesMade: '未做任何修改'
  }
}
