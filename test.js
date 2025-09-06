const createElement = (arr) => {
    const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
    console.log(htmlElements.join(' ')); // makes it a single string
};

const synonyms = ['hello', 'hi', 'ahlan'];
createElement(synonyms);