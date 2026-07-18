function openTab(evt, tabName) {
  // Hide all tabs
  var i, tabPanels, tabBtns;
  tabPanels = document.getElementsByClassName("tab-panel");
  for (i = 0; i < tabPanels.length; i++) {
    tabPanels[i].style.display = "none";
  }
  
  // Remove active from all buttons
  tabBtns = document.getElementsByClassName("tab-btn");
  for (i = 0; i < tabBtns.length; i++) {
    tabBtns[i].className = tabBtns[i].className.replace(" active", "");
  }
  
  // Show the clicked tab + mark button active
  document.getElementById(tabName).style.display = "block";
  evt.currentTarget.className += " active";
}

// This makes Description show by default when page loads
document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("description").style.display = "block";
});
