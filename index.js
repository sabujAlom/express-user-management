const express = require('express')
const app = express();
const port = process.env.PORT || 8000;


app.get('/', (req, res) =>{
    res.send('Hello from users World')
})

const users = [
    {id: 1, name: 'John Doe', email: 'john@example.com'},
    {id: 2, name: 'John Doe', email: 'john@example.com'},
    {id: 3, name: 'John Doe', email: 'john@example.com'},
]

app.get('/users', (req, res) => {
    res.send(users)
})

app.post('/users', (req, res) =>{
    console.log('Post Method is working');
    res.send('Post method is working');
})

app.get('/products', (req, res) => {
    res.sendStatus('products are jumping up and up')
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})