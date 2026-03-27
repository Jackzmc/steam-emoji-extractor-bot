# steam-emoji-extractor-bot

Simple bot that echos to any emoticon or sticker posted in a chat room with the url of that sticker/emoticon.

All urls are prefixed with `'` to stop steam from bedding

## Usage

1. Copy `sample.env` as `.env`
2. Fill in .env
3. `pnpm i && pnpm start`

You will need to provide steam auth code, defaults to sending to email on new accounts. Ensure no spaces. 
When you see 'Logged in as <username> successfully', it's ready to receive.

## Credits

apng to gif converter from [https://apng2gif.sourceforge.net/](https://apng2gif.sourceforge.net/)