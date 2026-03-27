import SteamUser from 'steam-user'
import Pino from 'pino'
import type { IncomingChatMessage } from 'steam-user/components/chatroom.js'

const log = Pino({
    level: "trace",
    transport: {
        target: "@mgcrea/pino-pretty-compact"
    }
})
const client = new SteamUser()

if(!process.env.STEAM_USER || !process.env.STEAM_PASS) throw new Error("Missing 'STEAM_USER' or 'STEAM_PASS' env")

client.logOn({
    accountName: process.env.STEAM_USER,
    password: process.env.STEAM_PASS,
})

client.on("loggedOn", () => {
    log.info(`Logged in as ${process.env.STEAM_USER} successfully`)
})

client.chat.on("chatMessage", async (event) => {
    // console.log('msg', event)
    //@ts-expect-error missing type in src
    const nodes = event.message_bbcode_parsed as unknown as TagNode[]
    if(nodes.length > 0) {
        log.trace({ nodes }, "nodes")

        const urls = nodes
            .map(node => {
                const result = checkNode(node)
                if(!result) return null
                log.trace({ result }, "got result")
                // add ' so steam doesn't embed it
                return `'${result.url}`
            })
            .filter(node => node != null)

        if(urls.length > 0) {
            try {
                await client.chat.sendChatMessage(event.chat_group_id, event.chat_id, urls.join("\n"))
            } catch(err) {
                log.error({}, "failed to reply", err)
            }
        }
    }
})

function checkNode(node: TagNode): Result | null {
    if(node.tag == "sticker") {
        return {
            type: "sticker",
            id: node.attrs.type,
            url: `https://community.akamai.steamstatic.com/economy/sticker/${encodeURIComponent(node.attrs.type)}`
        }
    } else if(node.tag == "emoticon") {
        return {
            type: "emoticon",
            id: node.content[0],
            url: `https://community.akamai.steamstatic.com/economy/emoticonlarge/${encodeURIComponent(node.content[0])}`
        }
    }
    return null
}

interface Result {
    type: "sticker" | "emoticon",
    id: string,
    url: string
}

type TagNode = {
    tag: string,
    content: any[],
    attrs: Record<string, any>
};