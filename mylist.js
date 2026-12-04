function showMyList() {
  var cards = "";

  for (var i = 0; i < myList.length; i++) {
    cards += makeCard(findMovie(myList[i]));
  }

  document.getElementById("myListGrid").innerHTML = cards;

  if (myList.length == 0) {
    document.getElementById("listMessage").innerHTML = "Your list is empty. Go to Browse and add some titles.";
  } else {
    document.getElementById("listMessage").innerHTML = "You have " + myList.length + " title(s) in your list.";
  }
}

function listChanged() {
  showMyList();
}

showMyList();
