# steam-emoji-extractor-bot

Simple bot that downloads all emoticons and stickers send to a chatroom it is in. It will in addition convert the .apng file for stickers to .gif, using apng2gif. 

## Usage

1. Download precompiled **apng2gif** binary to `vendor/` folder
    * From official [sourceforge](https://sourceforge.net/projects/apng2gif/)
    * From [jackz/apng2gif releases](https://git.jackz.me/jackz/apng2gif/releases) 
    
        `wget https://git.jackz.me/jackz/apng2gif/releases/download/v0.1.0/apng2gif -O vendor/apng2gif && chmod +x vendor/apng2gif`
1. Copy sample env, `cp sample.env .env`
2. Fill in .env file (STEAM_USER, STEAM_PASS required)
3. `pnpm i && pnpm start`

You will need to provide steam auth code, defaults to sending to email on new accounts. Ensure no spaces. 
When you see 'Logged in as <username> successfully', it's ready to receive.

## Credits

apng to gif converter from [https://apng2gif.sourceforge.net/](https://apng2gif.sourceforge.net/)