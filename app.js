const express = require('express');

let app = express();

app.set('view engine' , 'ejs');

app.use(express.static('public'));

let products =[
    {name : 'Laptop' , price : '$999' , desc : 'high performance laptop',image : '/images/laptopimg.jpeg'},
    {name : 'Mobile' , price : '$66' , desc: 'latest smartphone', image : '/images/mobileimg.jpeg'},
    {name: 'Headphones' , price : '$45' , desc : 'noise cancelling headphones', image : '/images/headphonesimg.jpeg'}
];

app.get('/' , (req,res) => {
    res.render('index' , {products})
});


app.listen(3001 , () => console.log('server started'));