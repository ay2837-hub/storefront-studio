/* ============================================================
   Storefront Studio
   Ashviqha Yesoda Ram
   One external script, linked from all three pages.
   ============================================================ */


/* ---- DOM query 1 ------------------------------------------
   The button on the home page that shows and hides the steps. */
var stepsButton = document.querySelector("#steps-button");

/* ---- DOM query 2 ------------------------------------------
   The ordered list of four steps that the button controls.   */
var stepsList = document.querySelector("#steps-list");

/* ---- DOM query 3 ------------------------------------------
   The span in the footer that holds the copyright year.      */
var yearSpan = document.querySelector("#year");


/* ---- The function that runs when the button is clicked ----
   It changes a CSS class on the list, which opens or closes
   it, and it changes the text inside the button to match.    */
function toggleSteps() {

  if (stepsList.classList.contains("is-open")) {
    /* The list is open, so close it */
    stepsList.classList.remove("is-open");
    stepsButton.textContent = "Show the four steps";
    stepsButton.setAttribute("aria-expanded", "false");
  } else {
    /* The list is closed, so open it */
    stepsList.classList.add("is-open");
    stepsButton.textContent = "Hide the four steps";
    stepsButton.setAttribute("aria-expanded", "true");
  }

}


/* ---- Listen for the click event ---------------------------
   The button only exists on the home page, so check that it
   is there before attaching the event listener.              */
if (stepsButton) {
  stepsButton.addEventListener("click", toggleSteps);
}


/* ---- Keep the footer year up to date ---------------------- */
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
