export type PermissionMode =
  | 'ask'
  | 'skip_all_permission_checks'
  | 'follow_a_plan'

export interface Logger {
  silly(message: string, ...args: unknown[]): void
  debug(message: string, ...args: unknown[]): void
  info(message: string, ...args: unknown[]): void
  warn(message: string, ...args: unknown[]): void
  error(message: string, ...args: unknown[]): void
}

export interface ClaudeForChromeContext {
  [key: string]: unknown
}

export declare const BROWSER_TOOLS: Array<{ name: string }>

export declare function createClaudeForChromeMcpServer(
  context?: ClaudeForChromeContext,
): {
  connect(transport?: unknown): Promise<void>
  close(): Promise<void>
}
