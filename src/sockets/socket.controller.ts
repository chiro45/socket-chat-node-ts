import { comprobateJWT } from "@helpers/generar-jwt";
import { ChatMessage } from "@models/chat-messages";
import type { Socket, Server as SocketIOServer } from "socket.io";
const chatMessages = new ChatMessage();

const socketController = async (socket: Socket, io: SocketIOServer) => {
  const user = await comprobateJWT(
    socket.handshake.headers["x-token"] as string,
  );
  if (!user) {
    return socket.disconnect();
  }
  //agregar el user conectado
  chatMessages.connectUser(user);
  socket.emit("receive-messages", chatMessages.lastThenMessages);
  io.emit("active-users", chatMessages.usersArr);

  //conectarlo a una sala especial
  socket.join(user.id);

  socket.on("send-message", (payload: { message: string; uid: string }) => {
    if (payload.uid) {
      console.log(payload);
      socket
        .to(payload.uid)
        .emit("private-message", { de: user.name, message: payload.message });
    } else {
      chatMessages.sendMessage(user.id, user.name, payload.message);
      io.emit("receive-messages", chatMessages.lastThenMessages);
    }
  });

  //limpia cuando alguien se desconecta
  socket.on("disconnect", () => {
    chatMessages.disconectUser(user.id);
    io.emit("active-users", chatMessages.usersArr);
  });
};

export default socketController;
