(() => {
  // Basic pager
  const basic = document.getElementById("basicPagination");
  let basicPage = 1;
  const basicButtons = [...basic.querySelectorAll(".basic-page")];

  function updateBasic() {
    basicButtons.forEach(button => {
      const active = Number(button.dataset.page) === basicPage;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    basic.querySelector('[data-action="prev"]').disabled = basicPage === 1;
    basic.querySelector('[data-action="next"]').disabled = basicPage === 5;
  }

  basic.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;
    if (button.dataset.page) basicPage = Number(button.dataset.page);
    if (button.dataset.action === "prev") basicPage = Math.max(1, basicPage - 1);
    if (button.dataset.action === "next") basicPage = Math.min(5, basicPage + 1);
    updateBasic();
  });
  updateBasic();

  // Premium pager: 100 records by default, 10 per page, page 5 selected.
  const pagination = document.getElementById("premiumPagination");
  const rangeInfo = document.getElementById("rangeInfo");
  const entriesSelect = document.getElementById("entriesSelect");
  const gotoInput = document.getElementById("gotoInput");
  const status = document.getElementById("status");
  let totalItems = 100;
  let pageSize = 10;
  let currentPage = 5;

  const totalPages = () => Math.max(1, Math.ceil(totalItems / pageSize));

  function makeButton(label, action, page, disabled = false, active = false, ariaLabel = "") {
    const button = document.createElement("button");
    button.type = "button";
    button.className = action === "prev" || action === "next"
      ? "premium-arrow" : "premium-page";
    button.dataset.action = action;
    if (page) button.dataset.page = String(page);
    button.textContent = label;
    button.disabled = disabled;
    if (active) {
      button.classList.add("active");
      button.setAttribute("aria-current", "page");
    }
    if (ariaLabel) button.setAttribute("aria-label", ariaLabel);
    return button;
  }

  function addEllipsis() {
    const span = document.createElement("span");
    span.className = "ellipsis";
    span.textContent = "…";
    span.setAttribute("aria-hidden", "true");
    pagination.append(span);
  }

  function renderPremium() {
    const pages = totalPages();
    currentPage = Math.min(Math.max(1, currentPage), pages);
    pagination.replaceChildren();
    pagination.append(makeButton("‹", "prev", null, currentPage === 1, false, "Previous page"));

    let visible;
    if (pages <= 7) {
      visible = Array.from({length: pages}, (_, i) => i + 1);
    } else if (currentPage <= 3) {
      visible = [1, 2, 3, 4, "right", pages];
    } else if (currentPage >= pages - 2) {
      visible = [1, "left", pages - 3, pages - 2, pages - 1, pages];
    } else {
      visible = [1, "left", currentPage - 1, currentPage, currentPage + 1, "right", pages];
    }

    visible.forEach(item => {
      if (item === "left" || item === "right") {
        addEllipsis();
      } else {
        pagination.append(makeButton(String(item), "page", item, false, item === currentPage));
      }
    });

    pagination.append(makeButton("›", "next", null, currentPage === pages, false, "Next page"));

    const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalItems);
    rangeInfo.textContent = `Showing ${start}–${end} of ${totalItems}`;
    gotoInput.max = String(pages);
    gotoInput.value = String(currentPage);
  }

  pagination.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button || button.disabled) return;
    const action = button.dataset.action;
    if (action === "prev") currentPage--;
    else if (action === "next") currentPage++;
    else if (action === "page") currentPage = Number(button.dataset.page);
    status.textContent = "";
    renderPremium();
  });

  entriesSelect.addEventListener("change", () => {
    pageSize = Number(entriesSelect.value);
    currentPage = 1;
    status.textContent = `Showing ${pageSize} entries per page`;
    renderPremium();
  });

  function goToPage() {
    const requested = Number.parseInt(gotoInput.value, 10);
    if (!Number.isFinite(requested) || requested < 1 || requested > totalPages()) {
      status.textContent = `Enter a page between 1 and ${totalPages()}`;
      gotoInput.value = String(currentPage);
      return;
    }
    currentPage = requested;
    status.textContent = `Moved to page ${currentPage}`;
    renderPremium();
  }

  document.getElementById("goButton").addEventListener("click", goToPage);
  gotoInput.addEventListener("keydown", event => {
    if (event.key === "Enter") goToPage();
  });

  renderPremium();
})();