export function cn(...inputs: string[]) {
  return inputs.filter(Boolean).join(' ')
}

export function formatContent(content: string): string[] {
  return content.split('\n').filter(line => line.trim().length > 0)
}
