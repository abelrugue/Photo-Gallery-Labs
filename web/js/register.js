"use strict";

import { userValidator } from "/js/validators/users.js";
import {messageRenderer} from "/js/renderers/messages.js";

function main() {
    let registerForm = document.getElementById("register-form");
    registerForm.onsubmit = handleSubmitRegister;
}

function handleSubmitRegister(event) {
    
    

    let form = event.target;
    let formData = new FormData(form);

    let errors = userValidator.validateRegister(formData);

    if (errors.length>0){
        event.preventDefault();

        let errorsDiv = document.getElementById("errors");
        errorsDiv.innerHTML="";

        for (let error of errors){
            messageRenderer.showErrorMessage(error);
        }
    }
}


document.addEventListener("DOMContentLoaded", main)