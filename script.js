let number = Math.floor(Math.random() * 100) + 1;

let check = () => {

    let guess = document.querySelector("#guess").value;

    if (guess == number) {
        document.querySelector("#result").innerText = "You Won!";
    }

    else if (guess > number) {
        document.querySelector("#result").innerText = "Too High!";
    }

    else {
        document.querySelector("#result").innerText = "Too Low!";
    }

};
