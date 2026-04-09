"use strict";

import { parseHTML } from "/js/utils/parseHTML.js";
import { galleryRenderer } from "/js/renderers/gallery.js";

import { photoswithusersAPI_auto } from '/js/api/_photoswithusers.js'
import {messageRenderer} from '/js/renderers/messages.js';

async function main() {
    loadAllPhotos();
}

async function loadAllPhotos() {
    let container = document.getElementById("gallery");
    try {
        let photos = await photoswithusersAPI_auto.getAll();

        let gallery = galleryRenderer.asCardGallery(photos);
        container.appendChild(gallery);
    } catch (err) {
        messageRenderer.showErrorMessage("Error while loading photos", err);
    }

}

document.addEventListener("DOMContentLoaded", main);