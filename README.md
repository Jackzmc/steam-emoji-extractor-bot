# steam-emoji-extractor-bot

Simple bot that echos to any emoticon or sticker posted in a chat room with the url of that sticker/emoticon.

All urls are prefixed with `'` to stop steam from bedding

## Usage

1. Download precomiled **apng2gif** binary to `vendor/` folder
    * From official [sourceforge](https://sourceforge.net/projects/apng2gif/)
    * From [jackz/apng2gif releases](https://git.jackz.me/jackz/apng2gif/releases) 
    
        `wget https://git.jackz.me/jackz/apng2gif/releases/download/v0.1.0/apng2gif -O vendor/apng2gif && chmod +x vendor/apng2gif`
1. Copy sample env, `cp sample.env .env`
2. Fill in .env file (STEAM_USER, STEAM_PASS required)
3. `pnpm i && pnpm start`

You will need to provide steam auth code, defaults to sending to email on new accounts. Ensure no spaces. 
When you see 'Logged in as <username> successfully', it's ready to receive.