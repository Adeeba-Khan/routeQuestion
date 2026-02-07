const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
let data=[
{
  "orderId": 101,
  "product": "Laptop",
  "price": 50000
}];

app.get('/orders',(req,res,next)=>{
    console.log(data);
    res.json(data);
res.send(`<html>Here is the list of all orders</html>`);
});

app.post('/orders',(req,res,next)=>{
    data.push(req.body);
res.send(`<html>A new order has been created.</html>`);
});
let users=[
{
  "userID": 101,
  "user": "Misha",
  "age": 50
}];

app.get('/users',(req,res,next)=>{
    res.json(users);
res.send(`<html>Here is the list of all users.</html>`);
});
app.post('/users',(req,res,next)=>{
    users.push(req.body);
res.send(`<html>A new user has been added.</html>`);
});
app.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000");
});