function login(){

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    if(email=="" || password==""){

        document.getElementById("message")
        .innerHTML="Please fill all fields";

    }

    else{

        document.getElementById("message")
        .innerHTML="Login Successful";

        setTimeout(function(){

            window.location.href="1.html";

        },1000);

    }

}