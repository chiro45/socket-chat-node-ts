import { Message } from "./message";
import type { IUser } from "src/types/user/usuario.types";

export class ChatMessage {
  messages: Message[];
  users: { [id: string]: IUser } = {};

  constructor() {
    this.messages = [];
    this.users = {};
  }

  get lastThenMessages() {
    return this.messages.slice(0, 10);
  }

  get usersArr() {
    return Object.values(this.users);
  }

  sendMessage(uid: string, name: string, message: string) {
    const newMessage = new Message(message, name, uid);
    this.messages.unshift(newMessage);
  }

  connectUser(user: IUser) {
    this.users[user.id] = user;
  }
  disconectUser(id: string) {
    delete this.users[id];
  }
}
