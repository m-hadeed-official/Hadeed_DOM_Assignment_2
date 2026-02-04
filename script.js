//task 1:
let welheading = document.getElementById("welcomeHeading")
welheading.innerText = "DOM Element Selected by ID";

// task 2:
let paragraphs = document.getElementsByTagName("p");
paragraphs[0].innerText = "First Paragraph Updated."

//task 3:
let btns = document.getElementsByClassName("t3btn");
btns[1].innerText = "Click Me";

//task 4:
let t4heading = document.querySelector("h2");
t4heading.style.color = "blue";

//task 5:
let listItems = document.querySelectorAll("ul li")
for(item of listItems){
item.style.color = "green";

}

//task 6:
let t6para = document.getElementsByClassName("t6para");
t6para[0].style.fontSize = "2rem";
t6para[0].style.color = "red";
t6para[0].style.backgroundColor = "black";




