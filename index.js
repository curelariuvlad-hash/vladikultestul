const express = require('express');
const app = express();
const port = 3000;



app.get('/', (req,res)=>{

	console.log('Test merge acum');
	res.send('Salut merge pana la urma ${port}asdasdadsa');


});
app.get('/backhome/:name', (req,res)=>{
	const name = req.params.name;
	console.log('Test merge acum');
	res.send(`Salut merge pana la urma ${port}asdasdadsa, ${name}!`);
});



app.listen(port, ()=>{
	console.log('A plecat pe http://localhost:${port}');

})
