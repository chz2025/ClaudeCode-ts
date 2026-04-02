const unavailableMessage =
  'Claude in Chrome MCP is not available in this reconstructed build.'

export const BROWSER_TOOLS = [
  'javascript_tool',
  'read_page',
  'find',
  'form_input',
  'computer',
  'navigate',
  'resize_window',
  'gif_creator',
  'upload_image',
  'get_page_text',
  'tabs_context_mcp',
  'tabs_create_mcp',
  'update_plan',
  'read_console_messages',
  'read_network_requests',
  'shortcuts_list',
  'shortcuts_execute',
].map(name => ({ name }))

export function createClaudeForChromeMcpServer() {
  return {
    async connect() {
      throw new Error(unavailableMessage)
    },
    async close() {
      return undefined
    },
  }
}
