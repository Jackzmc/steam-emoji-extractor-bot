# steam-emoji-extractor-bot

Simple bot that downloads all emoticons and stickers send to a chatroom it is in. It will in addition convert the .apng file for stickers to .gif, using apng2gif. 

## Usage

1. Copy `sample.env` as `.env`
2. Fill in .env
3. `pnpm i && pnpm start`

You will need to provide steam auth code, defaults to sending to email on new accounts. Ensure no spaces. 
When you see 'Logged in as <username> successfully', it's ready to receive.

## Credits

apng to gif converter from [https://apng2gif.sourceforge.net/](https://apng2gif.sourceforge.net/)