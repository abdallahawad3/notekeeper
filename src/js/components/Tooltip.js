'use strict';

export function Tooltip(ele) {
  ele.addEventListener("mouseenter", function () {
    const tooltipElement = document.createElement("span");
    tooltipElement.classList.add("tooltip", "text-body-small");
    tooltipElement.textContent = this.dataset.tooltip;

    const { top, left, height, width } = this.getBoundingClientRect();
    tooltipElement.style.position = "absolute";
    tooltipElement.style.top = top + height + 4 + "px";
    tooltipElement.style.left = left + width / 2 + "px";
    tooltipElement.style.transform = "translate(-50%,0)";
    tooltipElement.style.zIndex = "100";

    document.body.appendChild(tooltipElement);

    ele.addEventListener(
      "mouseleave",
      () => tooltipElement.remove(),
      { once: true }
    );
  });
}
