const kafka =
 require("./kafka");

const producer =
 kafka.producer();

async function run(){

 await producer.connect();

 setInterval(async ()=>{

   const event={

     orderId:
      Math.floor(
       Math.random()*1000
      ),

     status:
      ["PLACED",
       "SHIPPED",
       "DELIVERED"]

      [Math.floor(
        Math.random()*3
      )],

     userId:"123",

     time:new Date()
   };

   await producer.send({

     topic:"orders",

     messages:[
      {
       value:
        JSON.stringify(event)
      }
     ]

   });

   console.log(
    "Produced",
    event
   );

 },3000);

}

run();