export class Message {
  uid: string;
  name: string;
  message: string;
  constructor(message: string, user: string, uid: string) {
    this.uid = uid;
    this.name = user;
    this.message = message;
  }
}