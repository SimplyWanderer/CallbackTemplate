const pageName = window.location.pathname.split("/").pop().replace(".html", "");

const formattedName = pageName.charAt(0).toUpperCase() + pageName.slice(1);

document.title = `${projectSettings.Name} | ${formattedName}`;
