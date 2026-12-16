const metadata = new URL(mainURL.origin + "/code/image_metadata.json");
// console.log(metadata);

async function updatePage(list) {
    const image = document.getElementById("dance");
    const nameD = document.getElementById("nameBIG");
    const descript = document.getElementById("descBIG");
    
    document.body.style.backgroundColor = list.color;
    nameD.innerText = list.name + " - " + list.date;
    descript.innerText = list.description;

    let fullPath = "./images/" + list.file_path;
    // console.log(fullPath);
    // const IMAGEDATA = fetch(fullPath)
    //     .then((response) => response.blob())
    //     .then((response) => {
    //         console.log(response);
    //         let imageLink = URL.createObjectURL(response);
    //         image.src = imageLink;
    //     });
    image.src = fullPath;
}
async function updateImageData() {
    const JSONFILE = new Request(metadata);
    const JSONDATA = fetch(JSONFILE)
        .then((response) => response.json())
        .then((response) => {
            console.log(response);
            const imageName = mainURL.searchParams.get("image");
            console.log(imageName);

            let imageJSON
            for (let imID in response.list) {
                if (response.list[imID].name == imageName) {
                    imageJSON = response.list[imID];
                    break;
                }
            }
            console.log(imageJSON);
            if (!imageJSON) {
                console.warn("No such thing as that image. try smth else.");
                imageJSON = {
                    "color": "gray",
                    "name": "The Placeholder Image",
                    "date": "This is not where you're supposed to be... wuh oh...",
                    "description": "If you saw this through a page of mine, know that the image will be replaced soon! It's just been absurdly long since last time so I've lost my patience. If you're manually typing things in to find secrets... tough luck man, I'm sorry I don't have any. Regardless, please carry on and click that button for me, alright?",
                    "file_path": "placeholders/missing_image.png"
                };
            }
            updatePage(imageJSON);
        });
}
window.onload = updateImageData;
// updateImageData();

// const metaJSON = JSON.parse(JSONFILE);
// console.log(metaJSON);