const express = require('express');
const router = express.Router();
let {notes} = require("../data/db")

// get all notes
router.get('/', (req,res)=>{
  res.json(notes)
})

//get note by id
router.get('/:id', (req,res)=>{
  const note = notes.find((n)=>n.id===parseInt(req.params.id))
  if(!note) return res.status(404).json({message: "Note not found"})
  res.json(note);
})

//create a note - post 
router.post('/', (req,res)=>{
  const {title, content, categoryId} = req.body;
  const newNote = {
    id: notes.length+1,
    title, 
    content,
    categoryId: categoryId ||null
  }
  notes.push(newNote);
  res.status(201).json(newNote);
})

//update 
router.put('/:id', (req,res)=>{
  const note = notes.find((n) => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ message: "Note not found" });

  const {title, content, categoryId} = req.body;
  note.title = note.title || title;
  note.content = note.content || content;
  note.categoryId = categoryId ?? note.categoryId;

  res.json(note);

})

//delete

router.delete('/:id', (req,res)=>{
  const index = notes.findIndex((n)=>n.id==parseInt(req.params.id));
  if(index==-1) return res.status(404).json({message: "No note found"})
  
  notes.splice(index,1)
  res.json({message: "Note deleted successfully"})
})

module.exports = router;

