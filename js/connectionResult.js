document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const status = params.get("status");

  const icon = document.getElementById("resultIcon");
  const title = document.getElementById("resultTitle");
  const description = document.getElementById("resultDescription");

  // WAITING STATE
  if (!status) {
    icon.innerHTML =
      '<i aria-label="ellipsis-icon" data-lucide="ellipsis" width="40" height="40"></i>';
    icon.className = "result-icon waiting";

    title.textContent = "Waiting for Server Response";
    description.textContent =
      "Your account authorization is being processed.\nPlease wait while we receive the response.";
  }

  // SUCCESS STATE
  else if (status === "success") {
    icon.innerHTML =
      '<i aria-label="success-icon" data-lucide="check" width="30" height="30"></i>';
    icon.className = "result-icon success";

    title.textContent = "Connection Successful!";
    description.textContent =
      "Your account has been successfully connected. \nYou can now close this window";
  }

  // FAILED STATE
  else if (status === "error") {
    icon.innerHTML =
      '<i aria-label="failed-icon" data-lucide="x" width="30" height="30"></i>';
    icon.className = "result-icon error";

    title.textContent = "Connection Failed";
    description.textContent =
      "Something went wrong while the connection. Please try again.";
  }

  // UNKNOWN STATE
  else if (status !== "success" && status !== "error") {
    icon.innerHTML =
      '<i aria-label="failed-icon" data-lucide="ellipsis" width="30" height="30"></i>';
    icon.className = "result-icon error";

    title.textContent = "Status Incorrect";
    description.textContent =
      "Something went wrong while the connection. \nPlease try again.";
  }

  refreshIcons();
});
