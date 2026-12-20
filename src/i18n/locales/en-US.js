export default {
  common: {
    save: 'Save',
    delete: 'Delete',
    close: 'Close',
    edit: 'Edit',
    cancel: 'Cancel',
    confirm: 'Confirm',
    continue: 'Continue',
    stop: 'Stop',
    copy: 'Copy',
    paste: 'Paste',
    refresh: 'Refresh',
    examples: 'examples',
    instructions: 'Instructions',
    dialog: 'dialog',
    newMessage: 'new message',
    controlParameter: 'control parameter',
    errorMessages: 'Error Messages',
    advancedControl: 'Advanced Control'
  },
  footer: {
    feedback: 'Bug or feedback?'
  },
  controlParameter: {
    model: 'model',
    temperature: 'temperature',
    maxTokens: 'max_tokens',
    topLogprobs: 'top_logprobs',
    apiCompatibility: 'API compatibility',
    test: 'test',
    compatibilityTestResult: 'onPanda API compatibility test result',
    refreshModelList: 'Refresh model list',
    editLocalStorageApiConfigs: 'Edit custom API configs',
    editLocalStorageApiConfigsInstructions: `
- Connect your own APIs to onPanda
- We recommend clicking \`🤖 browser-agent\` in the examples and letting the agent help configure your API
  - You can also give [onpanda-docs/SKILL.md](https://raw.githubusercontent.com/on-panda/browser-agent-skills/main/skills/onpanda-docs/SKILL.md) and your requirements to another agent to help configure it
- Supports JSON5 (a more relaxed JSON format)
- The outer structure must be an array
- Example config:
\`\`\`js
[
    { // openAI chat completion API format
      "client_config": {
          "base_url": "https://vllm-test-api.diyer22.com/v1",
          "api_key": "your_api_key",
          "extra_headers": {},  // optional custom request headers
      },
      "chat_config": {  // chat completion request parameters
          // If no model is specified, /models will be called automatically to fetch the list
          "model": "Qwen/Qwen3-30B-A3B-Instruct-2507",
          "top_logprobs": 20,  // number of candidates; set to 0 to disable logprobs
          // ... supports any other request parameters
      },
      // Optional fields below:
      "endpoint_name": "example",  // API alias
      "tag_name": "custom",  // Quick model tag shown in the onPanda UI
      "low_priority": false,  // Whether low priority. Will be placed at the end of the model list, and the matching priority is also the lowest
      // "response_template": { "name_or_path": "Qwen/Qwen3.6-35B-A3B" },  // optional response template for continue generation with reasoning and tool_calls
      // "api_protocol": { "protocol": "anthropic", "endpoint": "messages" },  // onPanda also supports OpenAI Responses, Claude and Gemini API protocols
    },
    // { ... } another API config
]
\`\`\`
- You can view the current API configuration under \`Advanced Control\` → \`Current API config JSON\`.
    - Note: The configuration shown here is the final version after default values have been added.

**Privacy notice:**
- Custom API configs are stored locally in your browser (localStorage)
- When you use a custom API, onPanda sends the request directly from your browser and never uploads anything to third-party servers

**Additional for agent:**
- The model families and matching rules currently supported by onPanda are maintained in [responseTemplates/index.js](https://github.com/on-panda/on-panda/blob/main/src/utils/responseTemplates/index.js) (you can include this link when asking an agent which models are supported).
- If \`response_template\` is omitted and \`chat_config.model\` looks like an official model name or a Hugging Face repository ID, onPanda tries to detect a supported template automatically. Use Current API config JSON to determine whether a match was found.
- Information about \`api_protocol\` is available in [apiProtocols/index.js](https://github.com/on-panda/on-panda/blob/main/src/utils/apiProtocols/index.js)

`.replaceAll('{', '&#123;').replaceAll('}', '&#125;')
  },
  userMessages: {
    waiting: 'Waiting...',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    pasteManually: 'Clipboard read failed. Please paste manually.',
    responseRefreshed: 'Response probability refreshed',
    modelsRefreshed: 'Model list refresh completed',
    noPromptLogprobs: 'The current model does not support prompt_logprobs. Please switch to another model.',
    dropFilesHere: 'Drop *.panda*.json, *.chat*.json, local files, or folders here!',
    localFilesUploadTip: 'To load data, select a single matching JSON file. Other files and folders are shared with browserAgent. Write access is requested only for folders and recognized code, configuration, Markdown, or plain-text files.',
    localFilesReadOnly: '{count} files or folders were shared as read-only because write access was not granted.',
    directoryPickerUnavailable: 'This browser does not support picking folders directly. Please drag and drop the folder onto the page.',
    openAnnotatorPanel: 'Open annotator panel',
    waitingForModel: 'request, waiting response from model:',
    clickSendButton: '➡️ Please click the send button.'
  },
  localMcp: {
    safariUnsupportedTitle: 'Please use desktop Chrome to connect local MCP',
    safariUnsupportedMessage: 'Safari and iOS browsers block HTTPS pages from connecting to local HTTP MCP servers. Please use desktop Chrome or Firefox for this feature.'
  },
  tooltips: {
    dialogKeyHint: `Dialog tab:
1. Click the tag to switch to the corresponding dialog
2. You can also use the left and right arrow keys to switch dialog
3. Green dot indicates that the corresponding dialog's \`is_good\` is \`Y\`
4. Blue dot indicates that the corresponding dialog's response is new generated rather than continued`,
    saveData: 'Save the data',
    previousModification: 'Previous modification',
    nextModification: 'Next modification',
    deleteDialog: 'Delete current dialog',
    eraseDialog: 'Erase current dialog',
    clearAndReset: 'Clear and reset this data',
    restoreDialog: 'Restore current dialog',
    uploadFile: 'Upload local files (multiple supported)',
    uploadFolder: 'Choose folder',
    downloadFile: 'Download panda.json file',
    downloadWithCandidates: 'Include candidates',
    cleanUI: 'Clean UI (reading mode)',
    continueGenerating: 'Continue generating',
    stopGenerating: 'Stop generating',
    stopAgenticLoop: 'Running, stop it?',
    regenerate: 'Regenerate',
    modelTagClick: '1. Single-click the tag to switch model; double-click to switch and regenerate.\n2. If hold down the `Ctrl/Cmd` key and click or use the middle mouse button, will open a new window and regenerate using the chosen model.',
    stream: 'Some API providers have incomplete support for streaming mode, which may cause issues with continuation or top_logprobs. If you encounter such problems, try turning off stream.',
    testOnPandaCompatibility: 'Check the compatibility of the current API and model with the features required by onPanda.\nSee the [API compatibility documentation](https://github.com/on-panda/on-panda-docs/blob/main/content/en/API_compatibility.md) for an explanation of each parameter.\nPress F12 to open developer tools and view test requests and logs in the Console.',
    refreshTokenProb: 'Refresh tokens\' probability. Or',
    dblclickToPasteAndRefresh: 'double-click to',
    pasteAndRefresh: 'Paste & Refresh',
    copyResponse: 'Click to copy',
    orDoubleClickTo: 'Or double-click to',
    duplicateWindow: 'Duplicate Window',
    forceRequireApproval: 'Override each tool\'s require_approval setting: always asks for approval, never allows it automatically, and null keeps the tool\'s own setting.'
  },
  toolCallControl: {
    title: 'Tool Call Control',
    pendingTools: 'Pending tools',
    approvalRequired: 'Approval required',
    run: 'Run',
    reject: 'Reject',
    rejectConfirm: 'Sure?',
    guide: 'Guide',
    rejectGuidancePlaceholder: 'Optional message for model',
    retry: 'Retry',
    calling: 'Calling tools',
    callingLabel: 'Calling',
    unreadyTools: 'These tools cannot run right now',
    autoApproveRunNumLabel: 'Automatic approval run count',
    autoApproveStatus: 'auto approve',
  },
  placeholders: {
    submitEnter: 'Submit: `↵`; newline: `shift+↵`',
  },
  annotator: {
    annotatorPanel: 'Annotator Panel',
    isGood: 'is_good',
    isGoodTooltip: 'Is the last assistant\'s response good?',
    defaultChoice: 'If no choice was made, \'Y\' is the default if it is the latest dialog, otherwise \'N\' is the default.',
    noChoiceMade: 'No choice was made',
    latestDialogDefault: 'as it is the latest dialog, so \'Y\' is the default.',
    notLatestDialogDefault: 'as it is NOT the latest dialog, so \'N\' is the default.',
    currentDialogJson: 'current dialog JSON',
    tokens: 'tokens',
    dialogLevel: 'dialog level / data level',
    notSavedYet: 'Not saved yet',
    pandaTreeJson: 'panda tree JSON',
    title: 'title',
    uploadFile: 'upload file',
    updateTime: 'update time',
    description: 'description',
    comment: 'comment'
  },
  chatMessage: {
    emptyMessageIgnored: 'Empty message will be ignored',
    renderedMarkdown: 'rendered markdown:',
    contentExamplesHint: 'Examples · click a prompt to test.',
    clear: 'Clear',
    delete: 'Delete',
    send: 'Send',
    ctrlEnter: 'ctrl+enter'
  },
  dialogPanel: {
    promptLogprobsTooltip: 'After refreshing token probabilities, you can inspect the entire prompt logprobs visualization (chat templates).',
    promptVisualizationLabel: 'Full prompt visualization 🪄'
  },
  toolManagePanel: {
    configs: 'configs',
    candidate: 'candidate',
    loaded: 'loaded',
    empty: 'empty'
  },
  annotationUi: {
    projectName: 'Project',
    next: 'Next',
    delete: 'Delete',
    save: 'Save',
    noFiles: 'No panda JSON files found',
    missingFile: 'Panda JSON not found: {id}',
    saveSuccess: 'Saved successfully',
    deleteEmpty: 'Deleted successfully; no files remain'
  },
  header: {
    usage: 'Usage',
    readIntroduction: '**Please read the [introduction]({url}) first**',
    basicFeatures: 'Basic Features',
    advancedFeatures: 'Advanced Features',
    beginnerTips: 'Beginner\'s tips',
    asDataAnnotator: 'as Data Annotator',
    asWritingTool: 'as Writing Tool',
    asDrivingMode: 'as Model API',
    dataAnnotatorDesc: 'Scaling up your data efficiency with token-level supervision.',
    writingToolDesc: 'Precision byte-level control for LLM writing.',
    drivingModeDesc: 'You will disguise as an API, guiding the model to complete tasks while collecting annotated data.',
    instruction: `
### onPanda Instructions:
**Basic Features**
- Probability visualization: responses are composed of token chunks; the color under each chunk reflects its probability (green = high, red = low)
- Candidate continuations: hover over response text to see candidate chunks; click a candidate to continue from it
- Double-click to edit: double-click a chunk to modify it, then the model continues from your edit

**Image Features**
- You can paste images, audio and video directly into the input box
- Single-click an image to zoom in/out, double-click to open it
- Note: only specific models support image inputs

**Getting Started Tips**
- Feel free to try any button, most of them come with built-in tooltips.
- Recommend clicking all examples below in order to get familiar with onPanda

**Annotation Requirements**
- If you are not using onPanda for data annotation, you can ignore this section
- Prefer “candidate continuation”; if no suitable candidate exists, use “double-click edit” for problematic chunks
- Delete non-annotation-related history before saving

**Advanced Features**
- Select & rewrite: select a span of text to rewrite; rewritten text will be marked with a blue background
- Candidate chunks:
  - Right-click or Ctrl/Cmd+click a candidate to replace the current chunk
  - Middle-click or Alt+click a candidate to copy it to the clipboard
        `,
  },
  selectedTextPanel: {
    editSelection: 'Edit selection',
    improveByAI: '(WIP) Improve by AI',
    explainByAI: '(WIP) Explain by AI',
    regenerateSelection: '(WIP) Regenerate selection',
    editSelectionTextPlaceholder: 'Edit selection text',
    confirmEditSelection: 'Edit selection',
    instructionForAIImprovePlaceholder: '(WIP) Instruction for AI to improve',
    noChangesMade: 'No changes made'
  }
}
