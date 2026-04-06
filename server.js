const express = require('express')
const app = express()
const port = 3000


app.use(express.json());

let orders = [
    { id: 1, customer: 'გიორგი', item: 'ხაჭაპური', price: 15, status: 'Completed' },
    { id: 2, customer: 'ნინო', item: 'პიცა მარგარიტა', price: 25, status: 'Preparing' },
    { id: 3, customer: 'დათო', item: 'ცეზარი', price: 18, status: 'Pending' }
];



app.get('/orders', (req, res) => {
    res.send(orders);
})

app.get('/orders/:id', (req, res) => {
    res.send(orders[req.params.id-1]);
})

app.get('/orders/status/:statusName', (req, res) => {
    const { statusName } = req.params.status;

    const filtered = orders.filter(
        o => o.status.toLowerCase() === statusName.toLowerCase()
    );

    res.status(200).json(filtered);
});

app.get('orders/revenue', (req, res) => {
    const totalRevenue = req.params.price;

    res.status(200).json({ totalRevenue });
});


app.post('/orders', (req, res) => {
    const { costumer, item, price, status } = req.body;

    const newOrder = {
        id: orders.length + 1, costumer, item, status,  price};
    orders.push(newOrder);
    res.status(201).json(newOrder)
})


app.listen(port, () => {
    console.log(` app listening on port ${port}`)
})