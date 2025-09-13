'use strict';

import { getRelativeTime } from "../utils.js";
import { Tooltip } from "./Tooltip.js";

export const Card = function (noteObj) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.setAttribute("data-note", noteObj.noteId)
  card.innerHTML = `
          <h3 class="card-title text-title-medium">${noteObj.title}</h3>
          <p class="card-text text-body-large">${noteObj.text}</p>
          <div class="wrapper">
            <span class="card-time text-label-large">${getRelativeTime(noteObj.postedOn)}</span>
            <button
              class="icon-btn large"
              aria-label="Delete Note"
              data-tooltip="Delete Note"
            >
              <div class="state-layer"></div>
              <span class="material-symbols-rounded" aria-hidden="true"
                >delete</span
              >
              <div class="state-layer"></div>
            </button>
          </div>

          <div class="state-layer"></div>
      `

  Tooltip(card.querySelector("[data-tooltip]"))

  return card;
}