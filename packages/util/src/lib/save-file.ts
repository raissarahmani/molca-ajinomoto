import { existsSync, mkdirSync, promises } from "node:fs";
import path from "node:path";

export async function saveFilesToLocalDirectory(files: any[], directory: string) {
  if (!existsSync(directory)) {
    mkdirSync(directory, { recursive: true });
  }

  for (const file of files) {
    const filePath = path.join(directory, file.filename);

    try {
      await promises.writeFile(filePath, file.buffer);
    }
    catch (err) {
      console.error(`Failed to save file ${file.filename}:`, err);
    }
  }
}
