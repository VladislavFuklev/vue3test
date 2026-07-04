import type { ExportPayload, ImageOperations } from '@entities/image'
import { downloadJson } from '@shared/lib/file/downloadJson'

const EXPORTED_OPERATIONS_FILE_NAME = 'image-operations.json'

/**
 * Serializes the applied operations into the documented ExportPayload shape.
 * Combined with the original file, this JSON is sufficient to reproduce the
 * edited image exactly.
 */
export function exportOperationsAsJson(operations: ImageOperations): void {
  const payload: ExportPayload = {
    crop: operations.crop,
    filters: { ...operations.filters },
  }

  downloadJson(payload, EXPORTED_OPERATIONS_FILE_NAME)
}
