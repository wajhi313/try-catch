let form = document.getElementById("loginForm");

form.addEventListener("submit" , checkForm);

function checkForm (event) {
    event.preventDefault()

    let result = document.getElementById("result");

    try{
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        if (email === "" || password === "") {
            throw "please write correct"
        }
        result.innerHTML = "login successfully"

    }

    catch(error) {
        result.innerHTML = "error"
    }

}