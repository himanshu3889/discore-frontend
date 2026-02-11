export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
export const SERVER_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8090"
export const WEBSOCKET_URL = process.env.NEXT_PUBLIC_WEBSOCKET_URL || "ws://localhost:8090"
export const DEFAULT_AVATAR_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIJxOLfDct_vEPdS-6OsRnS-kDl_HCv5nI2A&s"

export enum WebsocketEvents {
    RoomJoin = "room.join",
    ChannelMessageAdd = "chhannel-message.add",
    ChannelMessageUpdate = "chhannel-message.update",
    DirectMessageAdd = "direct-message.add"
}