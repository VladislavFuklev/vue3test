import { downloadBlob } from '@shared/lib/file/downloadBlob'

const JSON_INDENT_SIZE = 2

export function downloadJson(data: unknown, fileName: string): void {
  const json = JSON.stringify(data, null, JSON_INDENT_SIZE)
  const blob = new Blob([json], { type: 'application/json' })

  downloadBlob(blob, fileName)
}
