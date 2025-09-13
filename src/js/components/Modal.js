'use strict';

import { client } from "../client.js";
import { db } from "../db.js";

/**
 * Create and message a modal for confirming and deleting the notebook
 * @param {string} title - The title of the item you need to deleted 
 * @returns {Object} An object that contains function to open modal, close modal and confirm deletion of item
 */


const overlay = document.createElement("div");
overlay.classList.add("overlay", "modal-overlay");

export const DeleteConfirmModal = function (title) {

  const modal = document.createElement("div");
  modal.classList.add("modal");

  modal.innerHTML = `
      <h3 class="modal-title text-title-medium">
        Are you sure you want to delete "${title}"?
      </h3>
      <div class="modal-footer">
        <button class="btn text" data-cancel-btn>
          <span class="text-label-large">Cancel </span>
          <div class="state-layer"></div>
        </button>
        <button class="btn text fill" data-submit-btn>
          <span class="text-label-large">Delete</span>
          <div class="state-layer"></div>
        </button>
      </div>
  `


  const closeBtn = modal.querySelector("[data-cancel-btn]")
  const open = function () {
    document.body.appendChild(modal);
    document.body.appendChild(overlay)
  }

  const close = function () {
    modal.parentNode.removeChild(modal);
    overlay.parentElement.removeChild(overlay)
  }

  closeBtn.addEventListener("click", close)

  /**
   * Handle the submission of the delete confirmation.
   * @param {Function} callback - The callback function to execute with confirmation result true for confirmation false for cancel
   */
  const deleteBtn = modal.querySelector("[data-submit-btn]")
  const onSubmit = function (noteID) {
    deleteBtn.addEventListener("click", function () {
      db.delete.notebook(noteID);
      client.notebook.delete(noteID)
      close()
    })

  }
  return { open, onSubmit, close }

}



/**
 * 
 * @param {string} [title="Untitled"]  the default title for note.
 * @param {string} [body="Add your note.."]  the default text for note.
 * @param {string} [time=""]  The time associated with the note
 * 
 * @returns The functions to handle open , close and handel submissions for modal.
 */
export const NoteModal = function (title = "Untitled", body = "Add your note..", time = "") {



  const modal = document.createElement("div");
  modal.classList.add("modal")
  modal.innerHTML = `
        <button class="icon-btn large" data-close-modal aria-label="Close modal">
          <span class="material-symbols-rounded" aria-hidden="true">close</span>
          <div class="state-layer"></div>
        </button>

        <input
          type="text"
          name="Note Title"
          class="modal-title text-title-medium"
          placeholder="${title}"
          data-note-field
        />

        <textarea
          name="Note Body"
          placeholder="Take a note..."
          class="modal-text text-body-large custom-scrollbar"
          data-note-field
        >${body}</textarea>

        <div class="modal-footer">
          <span class="time text-label-large">${time}</span>
          <button class="btn text" data-submit-btn>
            <span class="text-label-large">Save</span>
            <div class="state-layer"></div>
          </button>
        </div>
  `

  const closeModalBtn = modal.querySelector("[data-close-modal]")
  const [inputTitle, bodyText] = modal.querySelectorAll("[data-note-field]")
  const submitBtn = modal.querySelector("[data-submit-btn]")

  const open = function () {
    document.body.appendChild(modal)
    document.body.appendChild(overlay)
    inputTitle.focus();
  }

  const close = function () {
    document.body.removeChild(modal)
    document.body.removeChild(overlay)
  }

  closeModalBtn.addEventListener("click", close)


  submitBtn.disabled = true;

  const enableSubmit = function () {
    submitBtn.disabled = !inputTitle.value || !bodyText.value
  }

  inputTitle.addEventListener("keyup", enableSubmit)
  bodyText.addEventListener("keyup", enableSubmit)

  const onSubmit = function (callback) {

    submitBtn.addEventListener("click", function () {
      const noteData = {
        title: inputTitle.value,
        text: bodyText.value,

      }
      callback(noteData)
    })
  }
  return { open, close, onSubmit }
}