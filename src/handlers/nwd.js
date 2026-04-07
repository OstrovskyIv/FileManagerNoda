import { readdir } from 'node:fs/promises';

export const list = async (currentDir) => {
    const files = await readdir(currentDir, { withFileTypes: true });

    const result = files
        .map(file => ({
            Name: file.name,
            Type: file.isDirectory() ? 'directory' : 'file'
        }))
        .sort((a, b) => {
            if (a.Type === b.Type) return a.Name.localeCompare(b.Name);
            return a.Type === 'directory' ? -1 : 1;
        });

    console.table(result);
};