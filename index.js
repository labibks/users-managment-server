const express = require('express');
const cors = require('cors')
const app = express();
const port = process.env.PORT || 3000;

app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('users managment server available')
});

const users = [
    {id: 1, name: 'nusaifa', email: 'nusaifa@gmail.com'},
    {id: 2, name: 'anaya', email: 'anaya@gmail.com'},
    {id: 3, name: 'sabila noor', email: 'sabila@gmail.com'},
];

app.get('/users',(req,res)=>{
    res.send(users)
});

app.post('/users',(req,res)=>{
    console.log('post methode called',req.body)
    const newUser = req.body;
    newUser.id = users.length + 1
    users.push(newUser)
    res.send(newUser)
})

app.listen(port, ()=>{
    console.log(`Users server started on port: ${port}`)
})