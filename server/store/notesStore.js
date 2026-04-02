const { randomUUID } = require('crypto');

const notesById = new Map();

function list() {
  return Array.from(notesById.values()).sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
  );
}

function getById(id) {
  return notesById.get(id);
}

function create({ title, content }) {
  const now = new Date().toISOString();
  const id = randomUUID();
  const note = { id, title, content, createdAt: now, updatedAt: now };
  notesById.set(id, note);
  return note;
}

function update(id, { title, content }) {
  const existing = notesById.get(id);
  if (!existing) {
    return null;
  }
  const updated = {
    ...existing,
    title,
    content,
    updatedAt: new Date().toISOString()
  };
  notesById.set(id, updated);
  return updated;
}

function remove(id) {
  return notesById.delete(id);
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove
};
