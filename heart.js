function handleHeartClick(){
    const heartIcons = document.getElementsByClassName('heart-icon');
    const heartCountElement = document.getElementById('heart-count');
    let count = 0;

    for(const icon of heartIcons){
        icon.addEventListener('click',function(){
            count++;
            heartCountElement.innerText = count;
        })
    }
}
handleHeartClick();


