import express from "express";
const app = express();
const port = 3000;

// app.get("/", (req, res) => {
//   res.send("namsate sabji");
// });

app.use(express.json())
let tea = []
let nextId = 1

//add a new tea
app.post('/teas', (req,res) => {
    const {name, price} = req.body
    const newTea = {id: nextId++, name, price}
    tea.push(newTea)
    res.status(201).send(newTea)
})

//get all tea
app.get('/teas', (req,res) => {
    res.status(200).send(tea)
})

//get a tea with id
app.get('/teas/:id', (req,res) => {
    const teas = tea.find(t => t.id === parseInt(req.params.id))
    if(!tea) {
        return res.status(404).send('Tea not found')
    }
    res.status(200).send(teas)
})

//update tea
app.put('/teas/:id', (req,res) => {
    const teas = tea.find(t => t.id === parseInt(req.params.id))
    if(!tea) {
        return res.status(404).send('Tea not found')
    }
    const {name,price} = req.body
    tea.name = name
    tea.price = price
    res.status(200).send(teas)
})

//delete tea
app.delete('/teas/:id', (req,res) => {
    const index = tea.findIndex(t => t.id === parseInt(req.params.id))
    if(index === -1) {
        return res.status(404).send('Tea not found!')
    }
    tea.splice(index, 1)
    return res.status(200).send('Tea deleted')
})

app.listen(port, () => {
  console.log(`Server running at ${port}`);
});
