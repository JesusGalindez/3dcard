/*
  Supabase Integration for Pokemon Holographic Cards
*/

(function() {
  var SUPABASE_URL = "https://jidkpgtwlccbidzxyouz.supabase.co";
  var SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImppZGtwZ3R3bGNjYmlkenh5b3V6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA4NjczMjMsImV4cCI6MjA4NjQ0MzMyM30.ZS9uEXzuWaPX1SWJLTYN-43cPHD-UAuLx7QxLUhy1lU";

  // Wait for everything to load
  window.addEventListener("DOMContentLoaded", function() {
    var statusEl = document.getElementById("supabase-status");
    var cardsContainer = document.querySelector(".cards");

    // Check if supabase CDN loaded
    if (!window.supabase || !window.supabase.createClient) {
      console.error("Supabase JS not loaded");
      if (statusEl) statusEl.textContent = "Supabase CDN failed to load";
      return;
    }

    var client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log("Supabase client created");

    client
      .from("cards")
      .select("*")
      .order("created_at", { ascending: true })
      .then(function(result) {
        console.log("Supabase result:", result);
        
        if (result.error) {
          console.error("Supabase error:", result.error);
          if (statusEl) {
            statusEl.classList.add("error");
            statusEl.textContent = "Supabase error: " + result.error.message;
          }
          return;
        }

        var cards = result.data;
        if (!cards || cards.length === 0) {
          cardsContainer.innerHTML = "<p style=\"color:#fff\">No cards found</p>";
          return;
        }

        var html = "";
        for (var i = 0; i < cards.length; i++) {
          var card = cards[i];
          var isRainbow = card.card_type === "rainbow";
          var cls = "card card-dynamic" + (isRainbow ? " rainbow" : "") + " animated";
          
          var style = "";
          style += "--card-color1:" + (card.color1 || "#0ee") + ";";
          style += "--card-color2:" + (card.color2 || "#e0f") + ";";
          if (card.color3) style += "--card-color3:" + card.color3 + ";";
          if (card.color4) style += "--card-color4:" + card.color4 + ";";
          if (card.color5) style += "--card-color5:" + card.color5 + ";";
          style += "--front:url('" + card.image_url + "');";

          html += '<div class="three-d-wrapper">';
          html += '  <div class="' + cls + '" style="' + style + '" data-id="' + card.id + '">';
          html += '    <span class="card-label">' + card.name + '</span>';
          html += '  </div>';
          html += '</div>';
        }

        cardsContainer.innerHTML = html;
        console.log("Cards rendered:", cards.length);

        if (statusEl) {
          statusEl.classList.add("connected");
          statusEl.textContent = "Supabase ✓ connected · " + cards.length + " cards";
        }

        // Init jQuery effects
        if (typeof initCardEffects === "function") {
          initCardEffects();
        }
      })
      .catch(function(err) {
        console.error("Fetch error:", err);
        if (statusEl) {
          statusEl.classList.add("error");
          statusEl.textContent = "Error: " + err.message;
        }
      });
  });
})();
