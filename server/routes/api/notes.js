const express = require('express');
const { check, validationResult } = require('express-validator');
const notesStore = require('../../store/notesStore');

const router = express.Router();

const noteBodyValidators = [
  check('title', 'Title must be a string').isString(),
  check('title', 'Title is required').trim().notEmpty(),
  check('title', 'Title must be at most 500 characters').isLength({ max: 500 }),
  check('content', 'Content must be a string').isString(),
  check('content', 'Content is required').trim().notEmpty(),
  check('content', 'Content must be at most 5000 characters').isLength({
    max: 5000
  })
];

// @route   POST /notes
// @desc    Create a new note
router.post('/', noteBodyValidators, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const note = notesStore.create({
    title: req.body.title,
    content: req.body.content
  });

  res.status(201).location(`/notes/${note.id}`).json(note);
});

// @route   GET /notes
// @desc    List all notes
router.get('/', (req, res) => {
  res.json(notesStore.list());
});

// @route   GET /notes/:id
// @desc    Get a single note
router.get('/:id', (req, res) => {
  const note = notesStore.getById(req.params.id);
  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }
  res.json(note);
});

// @route   PUT /notes/:id
// @desc    Update an existing note
router.put('/:id', noteBodyValidators, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const updated = notesStore.update(req.params.id, {
    title: req.body.title,
    content: req.body.content
  });

  if (!updated) {
    return res.status(404).json({ message: 'Note not found' });
  }

  res.json(updated);
});

// @route   DELETE /notes/:id
// @desc    Delete a note
router.delete('/:id', (req, res) => {
  const deleted = notesStore.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: 'Note not found' });
  }
  res.status(204).send();
});

module.exports = router;
