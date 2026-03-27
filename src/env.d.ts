// This actually doesn't work. I just @ts-expect-error it
// Purpose: IncomingchatMessage's type is missing 'message_bbcode_parsed' field. It exists.
import "steam-user";

declare module "steam-user" {
    namespace SteamUser {
        namespace SteamChatRoomClient {
            interface IncomingChatMessage {
                message_bbcode_parsed?: Array<{
                    type: string;
                    tag?: string;
                    text?: string;
                    children?: TagNode[];
                }>;
            }
        }
    }

    // Define TagNode as a recursive type for BBCode parsing
    type TagNode = {
        type: string;
        tag?: string;
        text?: string;
        children?: TagNode[];
    };
}