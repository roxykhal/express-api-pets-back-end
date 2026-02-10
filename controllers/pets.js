// Add these at the top of the file:
const Pet = require('../models/pet.js');
const express = require('express');
const router = express.Router();

//READ - GET - /pets
router.get('/', async (req, res) => {
    try {
    const foundPets = await Pet.find();
    res.json(foundPets)
    } catch (err) {
        res.json({ err: err.message })
    }
})

//CREATE - POST - /Pets
router.post('/', async (req, res) => {
    try {
        const createdPet = await Pet.create(req.body)
        res.json(createdPet);
    } catch (err) {
        res.status(500).json({ err: err.message })
    }

})


//READ - GET - /pets/:petId
router.get('/:petId', async (req, res) => {
    try {
    const foundPet = await Pet.findById(req.params.petId);
    if(!foundPet) {
        res.status(404);
        throw new Error('Pet not found');
    }
    res.status(200).json(foundPet)
    } catch (err) {
        if(res.statusCode === 404) {
            res.json({ err: err.message })
        } else {
            res.status(500).json({ err: err.message })
        }
    }
})

//delete - 
router.delete('/:petId', async (req, res) => {
    try {
        const deletePet = await Pet.findByIdAndDelete(req.params.petId);
        if(!deletePet) {
            res.status(404);
            throw new Error('Pet not in DB');
        }
        res.status(200).json(deletePet)
    } catch (err) {
        res.json({ err: err.message})
    }
    
})

//UPDATE - PUT - /pets/:petId
// controllers/pets.js

// UPDATE - PUT - /pets/:petId
router.put('/:petId', async (req, res) => {
  try {
    const updatedPet = await Pet.findByIdAndUpdate(
      req.params.petId,
      req.body,
      { new: true }
    );

    if (!updatedPet) {
      return res.status(404).json({ err: 'Pet not found.' });
    }

    res.status(200).json(updatedPet);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});


module.exports = router;