'use strict';

import { deleteNotebook, findNote, findNotebook, generateID } from "./utils.js";

let noteKeeperDB = {};

const initializeDB = function () {
  const db = localStorage.getItem("noteKeeperDB")
  if (db) {
    noteKeeperDB = JSON.parse(db)
  } else {
    noteKeeperDB.notebooks = []
    localStorage.setItem("noteKeeperDB", JSON.stringify(noteKeeperDB))
  }

}

initializeDB()

const readDB = function () {
  noteKeeperDB = JSON.parse(localStorage.getItem("noteKeeperDB"))
}

const writeDB = function () {
  localStorage.setItem("noteKeeperDB", JSON.stringify(noteKeeperDB))
}

export const db = {
  post: {
    notebook(name) {
      readDB()
      const notebookData = {
        id: generateID(),
        name,
        notes: []
      }
      noteKeeperDB.notebooks.push(notebookData)
      writeDB()
      return notebookData;
    },

    /**
     * Add note to specific notebook in DB
     * 
      * @function
     * @param {string} id - The Id of the notebook to add the note to.
     * @param {Object} noteObj - The object to add
     * @returns {Object} The newly created note object*/
    note(id, noteObj) {
      readDB();
      const notebook = findNotebook(noteKeeperDB.notebooks, id)
      const noteData = {
        noteId: generateID(),
        id,
        ...noteObj,
        postedOn: new Date().getTime()
      }

      notebook.notes.unshift(noteData)
      writeDB()

      return noteData
    }
  },

  /**
   * 
   * Retrieves all data from localstorage
   * @function
   * @returns {Array<Object>} An array of notebooks object */
  get: {
    notebook() {
      readDB()
      return noteKeeperDB.notebooks;
    },
    note(id) {
      readDB();
      const notebook = findNotebook(noteKeeperDB.notebooks, id);
      writeDB()
      return notebook.notes
    }
  },


  /**
   *  Update The name of notebook in DB
   * @function
   * @param {string}  notebookId - The id of notebook to update.
   * @param {name} name - The name for notebook.
   * @returns {Object} The updated notebook object.*/
  update: {
    notebook(notebookID, name) {
      readDB();
      const notebook = findNotebook(noteKeeperDB.notebooks, notebookID)
      notebook.name = name;
      writeDB();
      return notebook
    },

    note(id, data) {
      readDB();
      const oldNote = findNote(noteKeeperDB, id);
      writeDB()
    }

  },

  delete: {
    notebook(notebookID) {
      readDB();
      const notebooks = deleteNotebook(noteKeeperDB.notebooks, notebookID)
      noteKeeperDB.notebooks = notebooks;
      writeDB();
      return notebooks
    }
  }
}