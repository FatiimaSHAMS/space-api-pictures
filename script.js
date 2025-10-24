const resultsNav = document.getElementById('resultsNav');
const favoritesNav = document.getElementById('favoritesNav');
const imagesContainer = document.querySelector('.images-container');
const saveConfirmed = document.querySelector('.save-confirmed');
const loader = document.querySelector('.loader');

// Get free from https://unsplash.com/developers
 const accessKey = '-qIBzreQVuAFAZG0sSMxOvgkCBblmPRqn2Lm5ihWjXo'; 

 //Array, With arrays, you need to remember methods like splice() with correct parameters or use filter()
 let resultsArray = [];
 //Object, just the delete operator and the property name.
 let favorites = {};

 function showContent(page) {
    window.scrollTo({top: 0, behavior:'instant'});
    if(page === 'results') {
       resultsNav.classList.remove('hidden');
       favoritesNav.classList.add('hidden');
    } else {
        resultsNav.classList.add('hidden');
       favoritesNav.classList.remove('hidden');
    }
    loader.classList.add('hidden');
 }

function createDOMNodes(page){
    const currentArray = page ==='results' ? resultsArray : Object.values(favorites);
    currentArray.forEach((result) =>{
        // Card Container
        const card =document.createElement('div');
        card.classList.add('card');
        // Link 
        const link = document.createElement('a');
        link.href = result.hurl;
        link.title = 'View Full Image';
        link.target = '_blank';
        // Image
        const image = document.createElement('img');
        image.src = result.url;
        image.alt = result.altImage;
        image.loading = 'lazy';
        image.classList.add('card-img-top');
        // Card Body
        const cardBody = document.createElement('div');
        cardBody.classList.add('card-body');
        const cardTitle = document.createElement('h5');
        cardTitle.classList.add('card-title');
        cardTitle.textContent = result.title;
        // Save Text
        const saveText = document.createElement('p');
        saveText.classList.add('clickable');
        
        if (page === 'results') {
            saveText.textContent = 'Add to Favorites';
            saveText.setAttribute('onclick', `saveFavorite('${result.url}')`);
        } else {
             saveText.textContent = 'Remove Favorites';
            saveText.setAttribute('onclick', `removeFavorite('${result.url}')`);
        }
        // Card Text 
        const cardTextResult = result.description === null ? 'Space Photo.': result.description;
        const cardText = document.createElement('p');
        cardText.classList.add('card-text');
        cardText.textContent = `${cardTextResult} A galaxy is a vast collection of stars, gas, and dust all held together by gravity. Stars are immense, glowing spheres of hot gas that generate light and heat through nuclear fusion. Planets are celestial bodies that orbit a star, are rounded by their own gravity, and have cleared their orbital path. Our own Sun is one of billions of stars in the Milky Way galaxy. Together, these stars and their orbiting planets form the fundamental building blocks of our universe`.trim();
        // Footer Container
        const footer = document.createElement('small');
        footer.classList.add('text-muted');
        // Date
        const date =document.createElement('strong');
        date.textContent = result.date.split('T')[0];
        // Author
        const author = document.createElement('span');
        author.textContent = ` ${result.author}`;
        // Append
        footer.append(date, author);
        cardBody.append(cardTitle, saveText, cardText, footer);
        link.appendChild(image);
        card.append(link, cardBody);
        imagesContainer.appendChild(card);
    });
}

 function updateDOM(page) { 
    //  Get Favorites from localStorage
    if (localStorage.getItem('spaceFavorites')) {
        favorites = JSON.parse(localStorage.getItem('spaceFavorites'));
    }
    imagesContainer.textContent ='';
    createDOMNodes(page);
    showContent(page);
 }

 async function getGalaxyPictures() {
    // Show Loader
    loader.classList.remove('hidden');
    try {
        // Generate random page number between 1-50 to get different results
        const randomPage = Math.floor(Math.random() * 50) + 1;
        const apiUrl = `https://api.unsplash.com/search/photos?query=space galaxy planet star&per_page=10&page=${randomPage}&client_id=${accessKey}`;
        const response = await fetch(apiUrl);
        const data = await response.json();
            
        resultsArray = data.results.map(photo => ({
            title: photo.alt_description,
            description: photo.description,
            author: photo.user.name,
            date: photo.created_at,
            altImage: photo.alt_description,
            hurl:photo.urls.raw,
            url: photo.urls.regular,
        }));
        updateDOM('results');
    }   catch (error) {
        }
}

//  Add Result to Favorites
function saveFavorite(itemUrl){
    // Loop through Results Array to select Favorite
    resultsArray.forEach((item) => {
        if (item.url.includes(itemUrl) && !favorites[itemUrl]) {
            favorites[itemUrl] = item;
            // Show Save Confirmation for 2 Seconds
            saveConfirmed.hidden = false;
            setTimeout(()=> {
                saveConfirmed.hidden = true;
            },2000);
            // Set Favorites in localStorage
            localStorage.setItem('spaceFavorites', JSON.stringify(favorites));
        }
    });
}

// Reemove item from Favorites
function removeFavorite(itemUrl) {
    if(favorites[itemUrl]) {
        delete favorites[itemUrl];
        // Set Favorites in localStorage
        localStorage.setItem('spaceFavorites', JSON.stringify(favorites));
        updateDOM('favorites');
    }
}

  getGalaxyPictures()
