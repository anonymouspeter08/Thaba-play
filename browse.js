function fillGenres() {
  var genres = [];

  for (var i = 0; i < movies.length; i++) {
    if (genres.indexOf(movies[i].genre) == -1) {
      genres.push(movies[i].genre);
    }
  }

  var options = '<option value="All">All genres</option>';
  for (var j = 0; j < genres.length; j++) {
    options += '<option value="' + genres[j] + '">' + genres[j] + '</option>';
  }
  document.getElementById("genreFilter").innerHTML = options;
}

function showCatalogue() {
  var searchText = document.getElementById("searchBox").value.toLowerCase();
  var genre = document.getElementById("genreFilter").value;
  var cards = "";
  var count = 0;

  for (var i = 0; i < movies.length; i++) {
    var words = (movies[i].title + " " + movies[i].description).toLowerCase();
    var matchesSearch = words.indexOf(searchText) != -1;
    var matchesGenre = genre == "All" || movies[i].genre == genre;

    if (matchesSearch && matchesGenre) {
      cards += makeCard(movies[i]);
      count++;
    }
  }

  if (count == 0) {
    cards = "<p>No titles found. Try another word or genre.</p>";
  }

  document.getElementById("catalogue").innerHTML = cards;
  document.getElementById("resultCount").innerHTML = "Showing " + count + " of " + movies.length + " titles";
}

fillGenres();
showCatalogue();
