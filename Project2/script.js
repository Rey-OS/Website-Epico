
function main() {
    console.log('Hello World');

    const greetButton = document.getElementById('greetButton');
    const greetMessage = document.getElementById('greetMessage');

    greetButton.addEventListener('click', () => {
        greetMessage.textContent = 'Java Script';
    });

}

main();