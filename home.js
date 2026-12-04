document.getElementById("heroTitle").innerHTML = movies[0].title;
document.getElementById("heroText").innerHTML = movies[0].description;

var trending = "";
var newReleases = "";

for (var i = 0; i < movies.length; i++) {
  trending += makeCard(movies[i]);

  if (movies[i].year >= 2018) {
    newReleases += makeCard(movies[i]);
  }
}

document.getElementById("trendingRow").innerHTML = trending;
document.getElementById("newRow").innerHTML = newReleases;
