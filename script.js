const number = document.querySelector(".number");
const tap = document.querySelector(".tap");
const minus = document.querySelector(".minus");
const reset = document.querySelector(".reset");

tap.addEventListener("click", () => {
    number.textContent = Number(number.textContent) + 1;
});

minus.addEventListener("click", () => {
    if(Number(number.textContent) > 0){
        number.textContent = Number(number.textContent) - 1;
    }

});

reset.addEventListener("click", () => {
    let answer = confirm("Hisobni 0 ga tushirmoqchimisiz?");
    if(answer){
        number.textContent = 0;
    }
});