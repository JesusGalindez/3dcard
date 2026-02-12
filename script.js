/*
  Holographic / Iridescent Card Effect
  - Sparkle GIF overlay
  - Animated gradient holo effect
  - color-dodge mix blend mode
  - 3D mouse/touch tracking

  Wrapped in initCardEffects() so it can be called
  after dynamic cards are loaded from Supabase.
*/

function initCardEffects() {
  var x;
  var $cards = $(".card");
  var $style = $(".hover");

  // Remove any previous event handlers to avoid duplicates
  $cards.off("mousemove touchmove mouseout touchend touchcancel");

  $cards
    .on("mousemove touchmove", function (e) {
      // normalise touch/mouse
      var pos = [e.offsetX, e.offsetY];
      e.preventDefault();
      if (e.type === "touchmove") {
        pos = [e.touches[0].clientX, e.touches[0].clientY];
      }
      var $card = $(this);
      // math for mouse position
      var l = pos[0];
      var t = pos[1];
      var h = $card.height();
      var w = $card.width();
      var px = Math.abs(Math.floor((100 / w) * l) - 100);
      var py = Math.abs(Math.floor((100 / h) * t) - 100);
      var pa = 50 - px + (50 - py);
      // math for gradient / background positions
      var lp = 50 + (px - 50) / 1.5;
      var tp = 50 + (py - 50) / 1.5;
      var px_spark = 50 + (px - 50) / 7;
      var py_spark = 50 + (py - 50) / 7;
      var p_opc = 20 + Math.abs(pa) * 1.5;
      var ty = ((tp - 50) / 2) * -1;
      var tx = ((lp - 50) / 1.5) * 0.5;
      // css to apply for active card
      var grad_pos = "background-position: " + lp + "% " + tp + "%;";
      var sprk_pos = "background-position: " + px_spark + "% " + py_spark + "%;";
      var opc = "opacity: " + p_opc / 100 + ";";
      var tf = "transform: rotateX(" + ty + "deg) rotateY(" + tx + "deg)";
      // need to use a <style> tag for pseudo elements
      var style =
        ".card:hover:before { " + grad_pos + " }\n" +
        ".card:hover:after { " + sprk_pos + " " + opc + " }";
      // set / apply css class and style
      $cards.removeClass("active");
      $card.removeClass("animated");
      $card.attr("style", tf + ";" + ($card.data("original-style") || ""));
      $style.html(style);
      if (e.type === "touchmove") {
        return false;
      }
      clearTimeout(x);
    })
    .on("mouseout touchend touchcancel", function () {
      // remove css, apply custom animation on end
      var $card = $(this);
      $style.html("");
      // Restore original inline style (CSS custom properties)
      var origStyle = $card.data("original-style") || "";
      $card.attr("style", origStyle);
      x = setTimeout(function () {
        $card.addClass("animated");
      }, 2500);
    });

  // Store original inline styles so they survive mouse tracking
  $cards.each(function () {
    var $card = $(this);
    $card.data("original-style", $card.attr("style") || "");
  });
}
