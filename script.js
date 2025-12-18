const fileInput = document.querySelector(".file-input"),
    filterOptions = document.querySelectorAll(".filter-section button"),
    filterName = document.querySelector(".filter-section .info .name"),
    filterValue = document.querySelector(".filter-section .info .value"),
    filterSlider = document.querySelector(".slider"),
    rotateOptions = document.querySelectorAll(".rotate-section button"),
    previewImg = document.querySelector(".preview-img img"),
    resetFilterBtn = document.querySelector(".reset-filter"),
    chooseImgBtn = document.querySelector(".choose-img"),
    saveImgBtn = document.querySelector(".save-img"),
    container = document.querySelector(".container"),
    placeholder = document.querySelector(".placeholder-text");

let brightness = 100, saturation = 100, inversion = 0, grayscale = 0, contrast = 100, blur = 0, sepia = 0;
let rotate = 0, flipHorizontal = 1, flipVertical = 1;
let activeFilter = "brightness";

const applyFilters = () => {
    previewImg.style.transform = `rotate(${rotate}deg) scale(${flipHorizontal}, ${flipVertical})`;
    previewImg.style.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale}%) contrast(${contrast}%) blur(${blur}px) sepia(${sepia}%)`;
}

const loadImage = () => {
    let file = fileInput.files[0];
    if (!file) return;
    previewImg.src = URL.createObjectURL(file);
    previewImg.addEventListener("load", () => {
        resetFilterBtn.click();
        container.classList.remove("disable");
        previewImg.style.display = "block";
        placeholder.style.display = "none";
    });
}

filterOptions.forEach(option => {
    option.addEventListener("click", () => {
        document.querySelector(".filter-section .active").classList.remove("active");
        option.classList.add("active");
        filterName.innerText = option.innerText;
        activeFilter = option.id;

        if (option.id === "brightness") {
            filterSlider.max = "200";
            filterSlider.value = brightness;
            filterValue.innerText = `${brightness}%`;
        } else if (option.id === "saturation") {
            filterSlider.max = "200";
            filterSlider.value = saturation;
            filterValue.innerText = `${saturation}%`;
        } else if (option.id === "inversion") {
            filterSlider.max = "100";
            filterSlider.value = inversion;
            filterValue.innerText = `${inversion}%`;
        } else if (option.id === "grayscale") {
            filterSlider.max = "100";
            filterSlider.value = grayscale;
            filterValue.innerText = `${grayscale}%`;
        } else if (option.id === "contrast") {
            filterSlider.max = "200";
            filterSlider.value = contrast;
            filterValue.innerText = `${contrast}%`;
        } else if (option.id === "blur") {
            filterSlider.max = "20";
            filterSlider.value = blur;
            filterValue.innerText = `${blur}px`;
        } else if (option.id === "sepia") {
            filterSlider.max = "100";
            filterSlider.value = sepia;
            filterValue.innerText = `${sepia}%`;
        }
    });
});

const updateFilter = () => {
    filterValue.innerText = (activeFilter === "blur") ? `${filterSlider.value}px` : `${filterSlider.value}%`;

    if (activeFilter === "brightness") {
        brightness = filterSlider.value;
    } else if (activeFilter === "saturation") {
        saturation = filterSlider.value;
    } else if (activeFilter === "inversion") {
        inversion = filterSlider.value;
    } else if (activeFilter === "grayscale") {
        grayscale = filterSlider.value;
    } else if (activeFilter === "contrast") {
        contrast = filterSlider.value;
    } else if (activeFilter === "blur") {
        blur = filterSlider.value;
    } else if (activeFilter === "sepia") {
        sepia = filterSlider.value;
    }
    applyFilters();
}

rotateOptions.forEach(option => {
    option.addEventListener("click", () => {
        if (option.id === "left") {
            rotate -= 90;
        } else if (option.id === "right") {
            rotate += 90;
        } else if (option.id === "horizontal") {
            flipHorizontal = flipHorizontal === 1 ? -1 : 1;
        } else if (option.id === "vertical") {
            flipVertical = flipVertical === 1 ? -1 : 1;
        }
        applyFilters();
    });
});

const resetFilter = () => {
    brightness = 100; saturation = 100; inversion = 0; grayscale = 0; contrast = 100; blur = 0; sepia = 0;
    rotate = 0; flipHorizontal = 1; flipVertical = 1;

    filterOptions[0].click();
    applyFilters();
}

const saveImage = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const isRotated90 = Math.abs(rotate % 180) === 90;

    if (isRotated90) {
        canvas.width = previewImg.naturalHeight;
        canvas.height = previewImg.naturalWidth;
    } else {
        canvas.width = previewImg.naturalWidth;
        canvas.height = previewImg.naturalHeight;
    }

    ctx.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale}%) contrast(${contrast}%) blur(${blur}px) sepia(${sepia}%)`;

    ctx.translate(canvas.width / 2, canvas.height / 2);
    if (rotate !== 0) {
        ctx.rotate(rotate * Math.PI / 180);
    }
    ctx.scale(flipHorizontal, flipVertical);


    ctx.drawImage(previewImg, -previewImg.naturalWidth / 2, -previewImg.naturalHeight / 2, previewImg.naturalWidth, previewImg.naturalHeight);

    const link = document.createElement("a");
    link.download = "lumina-edited.jpg";
    link.href = canvas.toDataURL();
    link.click();
}

fileInput.addEventListener("change", loadImage);
filterSlider.addEventListener("input", updateFilter);
resetFilterBtn.addEventListener("click", resetFilter);
saveImgBtn.addEventListener("click", saveImage);
chooseImgBtn.addEventListener("click", () => fileInput.click());
