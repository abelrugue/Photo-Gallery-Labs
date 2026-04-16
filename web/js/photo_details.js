"use strict";

import { photoRenderer } from "/js/renderers/photos.js";

import { photosAPI_auto } from '/js/api/_photos.js'
import { messageRenderer } from '/js/renderers/messages.js';

let urlParams = new URLSearchParams(window.location.search);
let photoId = urlParams.get("photoId");



async function main() {
    if (photoId === null) {
        messageRenderer.showErrorMessage("Pon un photoId");
    } else {
        loadPhotoDetails();
    }
    let deleteBtn = document.querySelector("#button-delete");
    deleteBtn.onclick = handleDelete;

    let editBtn = document.querySelector("#button-edit");
    editBtn.onclick = handleEdit;
}

async function handleDelete(event) {
    let answer = confirm("Estás seguro de borrar la foto?")
    if (answer) {
        try {
            await photosAPI_auto.delete(photoId);
            window.location.href = "index.html";
        } catch (err) {
            messageRenderer.showErrorMessage(err);
        }
    }
}

async function handleEdit(event) {
    window.location.href = "edit_photo.html?photoId=" + photoId;
}

async function loadPhotoDetails() {
    let photoContainer = document.querySelector("#photo-details-column");
    try {
        let photo = await photosAPI_auto.getById(photoId);

        let photoDetails = photoRenderer.asDetails(photo);
        photoContainer.appendChild(photoDetails);
    } catch (err) {
        messageRenderer.showErrorMessage("Error while loading photos", err);
    }

}

document.addEventListener("DOMContentLoaded", main);