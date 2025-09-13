'use strict';

import { client } from "../client.js";
import { db } from "../db.js";
import { activeNotebook, makeElemEditable } from "../utils.js";
import { DeleteConfirmModal } from "./Modal.js";
import { Tooltip } from "./Tooltip.js";

/**
 * Creates a navigation item representing a notebook. This item displays the notebook's name, allows editing
 * and deletion of the notebook, and handles click events to display its associated notes.
 *
 * @param {string} id - The unique identifier of the notebook.
 * @param {string} name - The name of the notebook.
 * @returns {HTMLElement} An HTML element representing the navigation item for the notebook.
 */


const notePanel = document.querySelector("[data-note-panel-title]")
export const NavItem = function (id, name) {
  const navItem = document.createElement("div");
  navItem.classList.add("nav-item")
  navItem.setAttribute("data-notebook", id)
  navItem.innerHTML = `
    <span class="text text-label-large" data-notebook-filed>${name}</span>
    <button
      class="icon-btn small"
      data-tooltip="Edit notebook"
      aria-label="Edit notebook"
      data-edit-btn>
      <span class="material-symbols-rounded" aria-hidden="true">edit</span>
      <div class="state-layer"></div>
    </button>

    <button
      class="icon-btn small"
      data-tooltip="Delete notebook"
      aria-label="Delete notebook"
      data-delete-btn>
      <span class="material-symbols-rounded" aria-hidden="true">delete</span>
      <div class="state-layer"></div>
    </button>

    <div class="state-layer"></div>
        `
  const tooltipElements = navItem.querySelectorAll('[data-tooltip]')
  tooltipElements.forEach(ele => Tooltip(ele))

  /** Handle the click event on the navigation item. update the note panel's title
    retrieves  the associated notes, and mark items as active
 */

  navItem.addEventListener("click", function (ele) {
    notePanel.textContent = name;
    activeNotebook.call(this)
    const noteList = db.get.note(this.dataset.notebook)
    client.note.read(noteList)
  })

  /**
   * Notebook Edit Functionality
   */

  const editBtn = navItem.querySelector("[data-edit-btn]")
  const navItemFiled = navItem.querySelector('[data-notebook-filed]')
  editBtn.addEventListener("click",
    makeElemEditable.bind(null, navItemFiled)
  )

  navItemFiled.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      navItemFiled.removeAttribute("contenteditable")

      // Update The notebook in the localstorage
      const notebook = db.update.notebook(id, navItemFiled.textContent)

      // Render The Updated Notebook panel

      notePanel.textContent = notebook.name
    }
  })


  const navItemDeleteBtn = navItem.querySelector("[data-delete-btn]")
  navItemDeleteBtn.addEventListener("click", function () {
    const modal = DeleteConfirmModal(name);
    modal.open();
    modal.onSubmit(id)
  })

  return navItem

}