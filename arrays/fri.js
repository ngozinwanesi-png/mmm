const cartCount =document.getElementById("cartCount")
const cartButton =document.querySelectorAll(".cart")
const pending =document.querySelectorAll(".pending")
let count = 0


function counting(){
    count++
    cartCount.textContent=count
}
cartButton.forEach(button => {
            button.addEventListener('click', counting);
        })
        

        function cartPending(){
            if (this.classList.contains('bg-green-300')) {
                this.classList.replace('bg-green-300', 'bg-blue-600');
                this.textContent = "active";
            } else {
                this.classList.replace('bg-blue-600', 'bg-green-300');
                this.textContent = "Active";
            }
        }
        pending.forEach(btn => {
            btn.addEventListener('click', cartPending);
        }

        )