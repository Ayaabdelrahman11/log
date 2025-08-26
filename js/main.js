function login(){
    let name=documnt .getElementById("name").value;
    let password=document.getElementById("password").value;
    let confirm=document.getElementById("confirm").value;
    let error = document.getElementById("error");
    let tt ='';

    if(name.length<3){
    tt = 'name must be more than 3 characters';
    error.innerHTML = tt;
    return false;
    }
    if(password.length<6){
        tt = 'password must be more than 6 characters';
        error.innerHTML = tt;
        return false;
    }
    if(password!==confirm){
        tt = 'password not match';
        error.innerHTML = tt;
        return false;
    }
}
login()


