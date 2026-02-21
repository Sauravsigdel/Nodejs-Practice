const express = require('express');
const app = express();
const Port = 3000;

app.get('/', (req, res, next) => {
  res.send('Hello form the Express server');
});

app.get('/about',(req, res, next)=> {
  res.json([
    {id:1, name:'Saurav', class:'BScCSIT'},
    {id:2, name:'Sujan', class:'BCA'}
  ]);
});

app.get('/about/:id', (req, res)=>{
  const id = Number(req.params.id);

  const products = [
    { id: 1, name: "Saurav", class: "BScCSIT" },
    { id: 2, name: "Sujan", class: "BCA" },
  ];

  const requestedProduct = products.find((product) => 
    product.id === id );
  res.json(requestedProduct);
  
})

app.listen(Port, () => {
  console.log(`The server is running in http://localhost:${Port}`);
})