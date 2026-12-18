export function parameterValueToJsonText({ value, schema } = {}) {
    const types = schema?.type ?? 'string'
    let parsedValue
    // XML has no type tags, so the first matching schema type wins, including string.
    for (const type of Array.isArray(types) ? types : [types]) {
        if (type === 'string') {
            break
        }
        if (type === 'boolean' && ['True', 'true', 'False', 'false'].includes(value)) {
            return value.toLowerCase()
        }
        if (type === 'null' && (value === 'None' || value === 'null')) {
            return 'null'
        }
        if (parsedValue === undefined) {
            try {
                parsedValue = JSON.parse(value)
            } catch {
                parsedValue = value
            }
        }
        if (
            (type === 'number' && Number.isFinite(parsedValue)) ||
            (type === 'integer' && Number.isInteger(parsedValue)) ||
            (type === 'array' && Array.isArray(parsedValue)) ||
            (type === 'object' && parsedValue !== null && typeof parsedValue === 'object' && !Array.isArray(parsedValue))
        ) {
            return value
        }
    }
    return JSON.stringify(value)
}

export function normalizeMessageToolCalls({ message, messages = [] } = {}) {
    if (!message.tool_calls?.length || (
        message.tool_calls.length === 1 && !Object.keys(message.tool_calls[0]).length
    )) {
        return message
    }

    message.tool_calls = message.tool_calls.filter(Boolean)
    const usedToolCallIds = new Set()
    var previousToolCallCount = 0
    for (const previousMessage of messages) {
        for (const toolCall of previousMessage.tool_calls || []) {
            if (!toolCall) {
                continue
            }
            previousToolCallCount += 1
            if (toolCall.id) {
                usedToolCallIds.add(toolCall.id)
            }
        }
    }
    for (const toolCall of message.tool_calls) {
        if (toolCall.id) {
            usedToolCallIds.add(toolCall.id)
        }
    }

    for (const [toolCallIndex, toolCall] of message.tool_calls.entries()) {
        toolCall.index = toolCallIndex
        if (toolCall.id) {
            continue
        }
        if (!toolCall.function?.name) {
            continue
        }
        var toolCallIdIndex = previousToolCallCount + toolCallIndex
        var toolCallId = `functions.${toolCall.function.name}:${toolCallIdIndex}`
        while (usedToolCallIds.has(toolCallId)) {
            toolCallIdIndex += 1
            toolCallId = `functions.${toolCall.function.name}:${toolCallIdIndex}`
        }
        toolCall.id = toolCallId
        usedToolCallIds.add(toolCallId)
    }
    return message
}
