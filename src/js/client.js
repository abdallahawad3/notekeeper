'use strict';

import { Card } from "./components/Card.js";
import { NavItem } from "./components/NavItem.js";
import { activeNotebook } from "./utils.js";

const sidebarList = document.querySelector('[data-sidebar-list]')
const notePanel = document.querySelector("[data-note-panel-title]")
const dataNotePanel = document.querySelector("[data-note-panel]")
const noteCreateBtns = document.querySelectorAll("[data-note-create-btn]")
const emptyNotes = `
       <div class="empty-notes" data-empty-notes>
        <span class="material-symbols-rounded" aria-hidden="true"
          >note_stack</span
        >
        <p class="text-headline-small">No notes</p>
      </div>
`


const disableNoteCreateBtn = function (isThereAnyNote) {
  noteCreateBtns.forEach((ele) => {
    ele.toggleAttribute("disabled", !isThereAnyNote);
  });
};
export const client = {
  notebook: {
    create(notebookData) {
      const navItem = NavItem(notebookData.id, notebookData.name)
      sidebarList.appendChild(navItem)
      activeNotebook.call(navItem)
      notePanel.textContent = notebookData.name
      dataNotePanel.innerHTML = emptyNotes
      disableNoteCreateBtn(true)
    }
    ,
    /**
     * Reads and display a list of notebook in the UI. 
     * @param {Array<Object>} Notebook List - the list of notebook to render.
     */
    read(notebookList) {
      disableNoteCreateBtn(notebookList.length)
      notebookList.forEach((ele, idx) => {
        const navItem = NavItem(ele.id, ele.name);
        if (idx === 0) {
          activeNotebook.call(navItem)
          notePanel.textContent = ele.name
        }
        sidebarList.appendChild(navItem)
      });
    },

    /**
     * Delete The notebook from the UI  
     * @param {string} notebookID - The Id from the ui
     */
    delete(notebookID) {
      const deletedNotebook = document.querySelector(`[data-notebook = "${notebookID}"]`);
      const activeItem = deletedNotebook.nextElementSibling ?? deletedNotebook.previousElementSibling
      if (activeItem) {
        activeItem.click()
      } else {
        notePanel.innerHTML = ""
        dataNotePanel.innerHTML = ""
        disableNoteCreateBtn(false)
      }
      deletedNotebook.remove()
    }
  },
  note: {
    create(noteObj) {
      const card = Card(noteObj)
      dataNotePanel.appendChild(card)
    },

    read(noteList) {
      if (noteList.length > 0) {
        dataNotePanel.innerHTML = ""
        noteList.forEach((ele) => {
          const card = Card(ele)
          dataNotePanel.appendChild(card)
        })
      } else {
        dataNotePanel.innerHTML = emptyNotes;
      }
    }
  }
}