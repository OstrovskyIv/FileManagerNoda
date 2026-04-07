import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';

export const compress = async (currentDir, src, dest) => {
    const srcPath = path.resolve(currentDir, src);
    const destPath = path.resolve(currentDir, dest);

    await pipeline(
        fs.createReadStream(srcPath),
        zlib.createBrotliCompress(),
        fs.createWriteStream(destPath)
    );
};

export const decompress = async (currentDir, src, dest) => {
    const srcPath = path.resolve(currentDir, src);
    const destPath = path.resolve(currentDir, dest);

    await pipeline(
        fs.createReadStream(srcPath),
        zlib.createBrotliDecompress(),
        fs.createWriteStream(destPath)
    );
};