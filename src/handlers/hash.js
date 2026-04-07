import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const calculateHash = async (currentDir, filePath) => {
    const fullPath = path.resolve(currentDir, filePath);
    const content = await readFile(fullPath);
    const hash = createHash('sha256').update(content).digest('hex');
    console.log(hash);
};