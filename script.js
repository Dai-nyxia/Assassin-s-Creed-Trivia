$(document).ready(function() {

  $(".answer").hide();


  $(".question").click(function() {
    $(this).toggleClass("active");
    $(this).next(".answer").fadeToggle(300);
  });


  let allShown = false;
  $("#toggle-all").click(function() {
    if (!allShown) {
      $(".answer").fadeIn(300);
      $(".question").addClass("active");
      $(this).text("Hide All Answers");
      allShown = true;
    } else {
      $(".answer").fadeOut(300);
      $(".question").removeClass("active");
      $(this).text("Show All Answers");
      allShown = false;
    }
  });
});
