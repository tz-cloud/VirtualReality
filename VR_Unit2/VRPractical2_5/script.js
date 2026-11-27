/* Note
   Feel free to use classes from past classwork and practical activities.  You may also create new classes.  
   If you wish to use objects from Unit 1, you can use cloneNode( ) to duplicate them.  As an added bonus you 
   can also incorporate classes that have animations integrated into them. 
*/

/* Challenge 1
   Add appropriate classes to use as objects in your maze.  Choose characters to represent these objects and 
   position them in the maze.   In Challenge 3 and 4, you will generate the maze along with any other object 
   you chose to put in the maze.  Get Creative!
*/



let maze = [
  "wwwwwwww-wwwwwwwwwwwww",
  "w-p-w----------w-----w",
  "w-w---w-wwwwww-w-www-w",
  "w-wwwww-w----w-w---w-w",
  "w-------w-ww-w-w-wpwpw",
  "w-wwww----w------wwwww",
  "w-w----w-wwpww-w-----w",
  "wpw-wwww-wwwww-wwwww-w",
  "www-w----wpwpw-------w",
  "w---wpwwww-w-wwpw-wwww",
  "wpw-----------www-----",
  "wwwwwwwwwwwwwwwwwwwwww",
];

/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene, goldCoins = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");

  let wall = new Wall(0, 1, 0);

  for(let r = 0; r < maze.length; r++){
    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "w"){
        new Wall(c,1,r);
      }
      else if(cols[c] == "-"){
        let gold = new Gold(c,1,r);
        goldCoins.push(gold);
      }else if(cols[c]=="p"){
        new Play(c,0,r);
      }
    }
  }
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */ 
    /* Challenge 4
       Make an appropriate decision based on the characters you chose to enter 
       in the maze.  Create an instance of the corresponding object.
    */
  loop();
})

function loop(){
  for(let gold of goldCoins){
    gold.float();
  }

  window.requestAnimationFrame( loop );
}