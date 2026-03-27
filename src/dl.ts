import { mkdir } from "node:fs/promises"
import path from "node:path"
import { createWriteStream } from 'fs';
import { pipeline } from 'stream';
import { promisify } from 'util';
import log from './logger.js'
import { convertPNGToGIF } from "./apng2gif.js";

const streamPipeline = promisify(pipeline);

const OUT_DIR = process.env.OUTPUT_FOLDER ?? path.join(import.meta.dirname, '../output')

await tryMkdir(OUT_DIR)

export interface Result {
    type: "sticker" | "emoticon",
    id: string,
    url: string
}

export async function download(result: Result) {
    const response = await fetch(result.url)
    if (!response.ok) throw new Error(`Failed to fetch: ${response.statusText}`);
    if (!response.body) throw new Error('ReadableStream is null');

    const outDir = path.join(OUT_DIR, result.type)
    const ext = result.type == 'emoticon' ? 'png' : 'apng'
    const filePath = path.join(outDir, `${result.id}.${ext}`)

    await tryMkdir(outDir)
    await streamPipeline(response.body, createWriteStream(filePath));

    if(result.type == 'sticker') {
        await convertPNGToGIF(filePath)
    }
}

export async function tryMkdir(path: string) {
    try {
        await mkdir(path)
        log.debug({ path }, 'mkdir')
    } catch(err: any) {
        if(err.code != "EEXIST")
            throw err 
    }
}