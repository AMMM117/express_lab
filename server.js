const express = require('express');
const app = express(); 

app.get('/', 
    (req, res)=>{
     console.log('here');
     res.send('Hi')
    })
    app.get('/potato' (req, res)=>{ 
        res.send('here are your potatoes')

    })
    app.get('/status', (req, res)=>{
        res.status(500).json(Message:"Error",)
    } )



app.listen(3030)