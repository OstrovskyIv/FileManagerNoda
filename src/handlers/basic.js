import fs from 'node:fs';
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';

export const cat = async (currentDir, filePath) => {
    const fullPath = path.resolve(currentDir, filePath);
    const readable = fs.createReadStream(fullPath);
    readable.on('error', () => console.log('Operation failed'));
    await pipeline(readable, process.stdout, { end: false });
    console.log('\n');
};

export const add = async (currentDir, fileName) => {
    const fullPath = path.resolve(currentDir, fileName);
    await fsPromises.writeFile(fullPath, '', { flag: 'wx' });
};

export const rn = async (currentDir, oldName, newName) => {
    const oldPath = path.resolve(currentDir, oldName);
    const newPath = path.resolve(currentDir, newName);
    await fsPromises.rename(oldPath, newPath);
};

export const cp = async (currentDir, src, destDir) => {
    const srcPath = path.resolve(currentDir, src);
    const destPath = path.resolve(currentDir, destDir, path.basename(src));
    await pipeline(fs.createReadStream(srcPath), fs.createWriteStream(destPath));
};

export const mv = async (currentDir, src, destDir) => {
    await cp(currentDir, src, destDir);
    await rm(currentDir, src);
};

export const rm = async (currentDir, filePath) => {
    const fullPath = path.resolve(currentDir, filePath);
    await fsPromises.rm(fullPath);
};