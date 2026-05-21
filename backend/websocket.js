const WebSocket =
 require("ws");

const server =
 new WebSocket.Server({

   port:8080

 });

const clients=
 new Set();

server.on(
 "connection",
 socket=>{

  clients.add(socket);

  socket.on(
   "close",
   ()=>clients.delete(socket)
  );

 });

module.exports={clients};