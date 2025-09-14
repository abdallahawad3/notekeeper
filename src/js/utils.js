'use strict';


/**
 * Adds an event listener to the specified element.
 *
 * @param {Array<HTMLElement>} $elements - The DOM element to attach the event to.
 * @param {string} event - The name of the event to listen for (e.g., 'click', 'input').
 * @param {Function} callback - The function to execute when the event is triggered.
 */

const addEventOnElement = function ($elements, event, callback) {

  $elements.forEach((ele) => ele.addEventListener(event,
    callback
  ))
}


const getGreetingMessage = (currentHour) => {
  const greet =
    currentHour < 5 ? "Night" :
      currentHour < 12 ? "Morning" :
        currentHour < 15 ? "Noon" :
          currentHour < 17 ? "Afternoon" :
            currentHour < 20 ? "Evening" : "Night"

  return `Good ${greet}`
}


let lastActiveNotebook;
const activeNotebook = function () {
  lastActiveNotebook?.classList.remove("active");
  this.classList.add("active")
  lastActiveNotebook = this

}

const makeElemEditable = function (ele) {
  ele.setAttribute("contenteditable", true);
  ele.focus()
}
const generateID = function () {
  return new Date().getTime().toString()
}

const findNotebook = function (db, notebookID) {
  return db.find((ele) => ele.id == notebookID)
}

const findNote = function (db, id) {
  let note;
  for (const notebook of db.notebooks) {

    note = notebook.notes.find((note) => note.noteId == id)
    if (note) break
  }


  return note
}

const deleteNotebook = function (db, notebookID) {
  return db.filter((ele) => ele.id != notebookID)
}
const getRelativeTime = function (time) {
  const currentTime = new Date().getTime()
  const minute = Math.floor((currentTime - time) / 1000 / 60)
  const hour = Math.floor(minute / 60);
  const day = Math.floor(hour / 24);


  return minute < 1 ? "Just now" : minute < 60 ? `${minute} min ago` : hour < 24 ? `${hour} hour ago` : `${day} day ago`
}
export {
  addEventOnElement,
  getGreetingMessage,
  activeNotebook,
  makeElemEditable,
  generateID,
  findNotebook,
  deleteNotebook,
  getRelativeTime,
  findNote

}


