const mozen =document.querySelectorAll(".cart")
const shalom =document.querySelectorAll(".buy")
const zinachi =document.getElementById("zinachi")
let count = 0


 function counting(){
    count++
    zinachi.textContent=count
 }
 mozen.forEach(button => {
    button.addEventListener('click', counting)
    })
    function cartPending(){
      if (this.classList.contains('bg-green-300')) {
                this.classList.replace('bg-green-300', 'bg-blue-600');
                this.textContent = "pending";
            } else {
                this.classList.replace('bg-blue-600', 'bg-green-300');
                this.textContent = "Active";
            }
        }
        shalom.forEach(btn => {
            btn.addEventListener('click', cartPending);
        }

        )
    
