const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let firstPasswordEl = document.querySelector("#firstPass-el")

let secondPasswordEl = document.querySelector("#secondPass-el")

let firstPassword = []

let secondPassword = []

let hasGenerated = false


function generate() {

  if (!hasGenerated) {


    for ( let i = 0; i < 15; i++ ) {
      

      let randomIndex =  Math.floor ( Math.random() * characters.length)

       firstPassword.push(characters[randomIndex])

       
    }

    for ( let i = 0; i < 15; i++ ) {

      let randomIndex =  Math.floor ( Math.random() * 92)

       secondPassword.push(characters[randomIndex])

       
    }

    firstPasswordEl.textContent = firstPassword.join("")

    secondPasswordEl.textContent = secondPassword.join("")

    hasGenerated = true

  } else {
    
    firstPassword = []

    secondPassword = []
    
    hasGenerated = false

    generate()
  }
  

    
    
}





