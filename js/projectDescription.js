document.addEventListener("DOMContentLoaded", () => {
  const projectAuthor = document.getElementById("projectAuthor");
  const projectName = document.getElementById("projectName");
  const projectSeparator = document.getElementById("projectSeparator");

  if (typeof projectSettings === "undefined") {
    if (projectSeparator) {
      projectSeparator.style.display = "none";
    }
    return;
  }

  const getDisplayText = (value) => {
    if (typeof value !== "string") {
      return "";
    }

    const text = value.trim();
    return ["", "undefined", "none"].includes(text.toLowerCase()) ? "" : text;
  };

  const name = getDisplayText(projectSettings.Name);
  const author = getDisplayText(projectSettings.Author);

  if (projectName) {
    projectName.textContent = name;
  }
  if (projectAuthor) {
    projectAuthor.textContent = author;
  }
  if (projectSeparator) {
    projectSeparator.style.display = !name || !author ? "none" : "";
  }
});
