const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const notesRoutes = require('./routes/notes');
const categoryRoutes = require('./routes/categories');

app.get("/", (req, res) => {
  res.send("Notes + Categories API is running 🚀");
});

app.use('/notes', notesRoutes);
app.use('/categories', categoryRoutes);

app.listen(3000, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})
