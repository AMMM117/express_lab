const express = require('express');
const app = express(); 
const userRouter = require('./routes/users');
const wordsRouter = require('./routes/words');  

app.set ('view engine', 'ejs')
app.use(express.static("public"))
app.use('/users', userRouter);
app.use('/words', wordsRouter); 
app.get('/',
  (req, res) => {
    console.log('Here');
    res.render('index', { userName: "Anthony" });
  }
);
app.get('/', 
    (req, res)=>{
     console.log('here');
     res.render('index',{text:'world'})
    });
    app.get('/potato', (req, res)=>{ 
        res.send('here are your potatoes')

    })
    app.get('/status', (req, res)=>{
        res.status(500).json({Message:"Error",})
    } )



app.listen(3030)