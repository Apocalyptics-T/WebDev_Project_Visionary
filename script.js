const CarOfTheWeek = document.getElementById("CarOfTheWeek");

CarOfTheWeek.style.transition = "transform 0.3s ease";

CarOfTheWeek.addEventListener("mouseenter", function() {
    CarOfTheWeek.style.transform = "scale(1.05)";
});

CarOfTheWeek.addEventListener("mouseleave", function() {
    CarOfTheWeek.style.transform = "scale(1)";
});

const profile = document.getElementById("profile");

profile.style.transition = "transform 0.3s ease";

profile.addEventListener("mouseenter", function() {
    profile.style.transform = "scale(1.05)";
});

profile.addEventListener("mouseleave", function() {
    profile.style.transform = "scale(1)";
});

/*
function validateForm() {
 event.preventDefault();   // Stop page reload
 let firstName = document.forms["Form"]["firstName"].value;
  if (firstName == "") {
    alert("Name must be filled out");
    return;
  }

  console.log(x);
}
*/
