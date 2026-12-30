let user = document.getElementById('username');
let picture = document.getElementById('picture');
let banner = document.getElementById('banner');
let male = document.getElementById('male');
let female = document.getElementById('female');
let select = document.querySelector('select');
let discription = document.querySelector('textarea');

let cards = document.querySelector('.cards');

function submit() {
    if (user.value.trim() == '' ||
        picture.value.trim() == '' ||
        banner.value.trim() == '' ||
        discription.value.trim() == '' ||
        (!male.checked && !female.checked)) {
        alert('File Karo Pehle!');
        return;
    } else {

        let selected = '';
        if (male.checked) {
            selected = 'male';
        } else if (female.checked) {
            selected = 'female';
        }

        cards.innerHTML += `
            <div class="card">
            <img src="${banner.value}"
                alt="Banner Image" class="banImg">
            <img src="${picture.value}"
                alt="Picture Image" class="picImg">
                <h1>${user.value}</h1>
                <p>${discription.value}</p>
                <span id="card_gender">gender <span> ${selected}</span></span><br>
                <span id="card_country">country<span>${select.value}</span></span>
        </div>
        `;
    }
    user.value = '';
    picture.value = '';
    banner.value = '';
    discription.value = '';
    male.checked = false;
    female.checked = false;
    select.selectedIndex = 0;

}