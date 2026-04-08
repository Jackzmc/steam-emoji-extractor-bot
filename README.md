# steam-emoji-extractor-bot

Simple steam bot that extracts emoticons and stickers sent to it for use in Discord / Fluxer / Stoat. Stickers are autoamtically converted to GIFs.

## Usage

Requires a steam account, ideally a dedicated bot account. 

1. Clone repository `git clone https://git.jackz.me/jackz/steam-emoji-extractor-bot.git` or download from releases
2. Download precompiled **apng2gif** binary to `vendor/` folder
    * From official [sourceforge](https://sourceforge.net/projects/apng2gif/)
    * From [jackz/apng2gif releases](https://git.jackz.me/jackz/apng2gif/releases) 
    
        `wget https://git.jackz.me/jackz/apng2gif/releases/download/v0.1.0/apng2gif -O vendor/apng2gif && chmod +x vendor/apng2gif`
3. Copy sample env, `cp sample.env .env`
3. Fill in .env file (STEAM_USER, STEAM_PASS required)
4. `pnpm i && pnpm start`

You will need to provide a steam auth code, which defaults to sending to email on new accounts. Ensure no spaces when copying. 
When you see _Logged in as <username> successfully_, it's ready to receive.

Then, send any amount of emoticons and stickers to the logged in account in DMs or group chats, and it will download them all.

## Credits

apng to gif converter from [https://apng2gif.sourceforge.net/](https://apng2gif.sourceforge.net/)