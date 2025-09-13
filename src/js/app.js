'use strict';

import { Tooltip } from "./components/Tooltip.js";
// Import All Modules
import { activeNotebook, addEventOnElement, getGreetingMessage, makeElemEditable } from "./utils.js";
import { db } from "./db.js"
import { client } from "./client.js";
import { NoteModal } from "./components/Modal.js";
// Toggle Sidebar in small screen
const $sidebar = document.querySelector('[data-sidebar]');
const $sidebarToggler = document.querySelectorAll('[data-sidebar-toggler]')
const $overlay = document.querySelector('[data-sidebar-overlay]')

addEventOnElement($sidebarToggler, "click", () => {
  $sidebar.classList.toggle("active")
  $overlay.classList.toggle("active")
})

/**
 * initialize tooltip behaver fot all Dom Elements with a "data-tooltip" attribute.
 * 
 */


const $tooltipElements = document.querySelectorAll('[data-tooltip]')
$tooltipElements.forEach((ele) => Tooltip(ele))
// Show Greeting Message

const $greetingElement = document.querySelector("[data-greeting]")

const currentHour = new Date().getHours();
const greetingMessage = getGreetingMessage(currentHour)
$greetingElement.textContent = greetingMessage

// Show Date Message

const $dateElement = document.querySelector("[data-current-date")
const currantData = new Date().toDateString().replace(" ", ",")
$dateElement.textContent = currantData;


/**
 * Notebook Create
 */

const sidebarList = document.querySelector('[data-sidebar-list]')
const addNotebook = document.querySelector('[data-add-notebook]')

function showNotebookFelid() {
  const navItem = document.createElement("div");
  navItem.classList.add("nav-item")
  navItem.innerHTML = `
    <span class="text text-label-large" data-notebook-filed></span>   
      <div class="state-layer"></div>
  `
  sidebarList.appendChild(navItem)

  const navItemField = navItem.querySelector("[data-notebook-filed]")
  activeNotebook.call(navItem)
  makeElemEditable(navItemField)
  // When User press enter then create notebook
  navItemField.addEventListener("keydown", createNotebook)

}
addNotebook.addEventListener("click", showNotebookFelid)

const createNotebook = function (event) {
  const { key } = event
  if (key === "Enter") {
    const notebook = db.post.notebook(this.textContent || "Untitled");
    this.parentElement.remove()

    // Render nav item
    client.notebook.create(notebook)
  }
}


// Render existing notebooks from localstorage and send it to client to render it.

const renderExistingNotebooks = function () {
  const notebookList = db.get.notebook();
  client.notebook.read(notebookList)
}


renderExistingNotebooks()

const noteCreateBtns = document.querySelectorAll("[data-note-create-btn]")

addEventOnElement(noteCreateBtns, "click", function () {
  const modal = NoteModal();
  modal.open()
  modal.onSubmit(function (noteObject) {
    const activeNotebookID = document.querySelector("[data-notebook].active").dataset.notebook
    const noteData = db.post.note(activeNotebookID, noteObject);
    client.note.create(noteData)
    modal.close();
  })
})


const renderExistNotes = function () {
  const activeNotebookId = document.querySelector("[data-notebook].active")?.dataset.notebook;
  if (activeNotebookId) {
    const noteList = db.get.note(activeNotebookId);
    client.note.read(noteList)
  }
}




renderExistNotes()