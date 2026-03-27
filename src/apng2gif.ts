import { spawn } from 'child_process'
import log from './logger.js'
import { unlink } from 'fs'

const keepFile = !process.env.CONVERTER_KEEP_APNG || process.env.CONVERTER_KEEP_APNG == 'true' || process.env.CONVERTER_KEEP_APNG == '1'

export async function convertPNGToGIF(filepath: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const child = spawn('./vendor/apng2gif', [ filepath ])
        log.trace({ pid: child.pid }, 'png2gif: converting', filepath)
        child.on('close', code => {
            if(code == 0) {
                const newFilePath = filepath.replace('.apng', '.gif')
                log.debug({ pid: child.pid, code }, 'png2gif: OK', newFilePath)
                if(keepFile) {
                    resolve(newFilePath)
                } else {
                    log.debug({ pid: child.pid }, 'png2gif: deleting original file')
                    unlink(filepath, (err) => {
                        if(err) reject(err)
                        resolve(newFilePath)
                    })
                }
            } else {
                log.debug({ pid: child.pid, code }, 'png2gif: ERROR - process exited with code', code)
                reject(new Error(`Process exited with code ${code}`));
            }
        })

        child.on('error', reject);
    })
}