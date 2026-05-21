const kafka =
 require("./kafka");

const { clients } =
 require("./websocket");

const consumer=
 kafka.consumer({

   groupId:"react-ui"

 });

async function run(){

 await consumer.connect();

 await consumer.subscribe({

  topic:"orders"

 });

 await consumer.run({

 eachMessage:
 async ({message})=>{

   const event=
    JSON.parse(

     message.value.toString()

    );

   console.log(
    "Received",
    event
   );

   clients.forEach(client=>{

    if(
      client.readyState===1
    ){

      client.send(
       JSON.stringify(event)
      );

    }

   });

 }

 });

}

run();