'use strict';

import { NavItem } from "./components/NavItem.js";
import { activeNotebook } from "./utils.js";

const sidebarList = document.querySelector('[data-sidebar-list]')
const notePanel = document.querySelector("[data-note-panel-title]")
export const client = {
  notebook: {
    create(notebookData) {
      const navItem = NavItem(notebookData.id, notebookData.name)
      sidebarList.appendChild(navItem)
      activeNotebook.call(navItem)
      notePanel.textContent = notebookData.name
    }
    ,
    /**
     * Reads and display a list of notebook in the UI. 
     * @param {Array<Object>} Notebook List - the list of notebook to render.
     */
    read(notebookList) {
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
      }
      deletedNotebook.remove()
    }
  }
}