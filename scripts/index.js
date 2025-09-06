const createElement = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(' '); // makes it a single string
};
const manageLoading = (status) => {
  if (status == true) {
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('lesson-container').classList.add('hidden');
  }
  else {
    document.getElementById('lesson-container').classList.remove('hidden');
    document.getElementById('loading').classList.add('hidden');
  }

}
// speech function
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadLesson = () => {
  fetch('https://openapi.programming-hero.com/api/levels/all')
    .then((res) => res.json())
    .then((json) => displayLesson(json.data))
}
const removeActive = () => {
  const lessonButtons = document.querySelectorAll('.lesson-btn');
  lessonButtons.forEach((btn) => btn.classList.remove('active'))
}
const loadLevelWord = (id) => {
  manageLoading (true)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add('active')
      displayLevelWord(data.data)
    })

}
const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetail(details.data)
}
// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }
const displayWordDetail = (word) => {

  console.log(word)
  const wordBox = document.getElementById('word-detail-container');
  wordBox.innerHTML = `
        <div>
        <h2 class="text-2xl font-bold">${word.word}<span>(<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</span></h2>
      </div>
      <div>
        <h3 class="text-sm font-semibold">Meaning</h3>
        <h3 class="text-sm font-semibold bangla-font">${word.meaning}</h3>
      </div>
      <div>
        <h3 class='text-sm font-semibold'>Example</h3>
        <p class="text-sm font-medium">${word.sentence}</p>
      </div>
      <div class="mt-6">
        <h4 class="text-sm font-medium bangla-font">সমার্থক শব্দ গুলো</h4>
        <div class="btn text-left">${createElement(word.synonyms)}</div>
      </div>
      <div>
        <button></button>
      </div>
  `;
  document.getElementById('my_modal_5').showModal();
}
const displayLevelWord = (words) => {
  manageLoading (false)
  const wordContainer = document.getElementById('word-container');
  wordContainer.innerHTML = '';
  if (words.length == 0) {
    wordContainer.innerHTML = `
        <div class="bangla-font text-center col-span-full space-y-3">
      <img class="mx-auto" src="./assets/alert-error.png" alt="">
      <p class="text-sm font-normal text-[#79716B] ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="text-[2rem] font-medium">নেক্সট Lesson এ যান</h2>
    </div>
        `;
        return
  }

  words.forEach((word) => {
    console.log(word)
    const wordCard = document.createElement('div');
    wordCard.innerHTML = `
        <div class="bg-white text-center h-[350px] rounded-lg shadow-sm flex flex-col justify-between">
    
    <!-- Top content -->
    <div class="space-y-5 mt-20">
      <h2 class="text-2xl font-semibold">${word.word ? word.word : "সব্দ পাওয়া যায়নি"}</h2>
      <p class="font-semibold text-[#000000]">Meaning / Pronunciation</p>
      <h2 class="text-1xl md:text-[1.25rem] font-medium md:font-semibold text-[#18181B] bangla-font">
        "${word.meaning ? word.meaning : "অর্থো পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "Pronunciation পাওয়া যায়নি"}"
      </h2>
    </div>

    <!-- Bottom icons (always same position) -->
    <div class="flex justify-between items-center px-5 mb-5">
      <button onclick="loadWordDetail(${word.id})" class="bg-[#1A91FF10] p-2 rounded-md hover:bg-[#1A91FF]">
        <i class="fa-solid fa-circle-info"></i>
      </button>
      <button onclick="pronounceWord('${word.word}')" class="bg-[#1A91FF10] p-2 rounded-md hover:bg-[#1A91FF]">
        <i class="fa-solid fa-volume-high"></i>
      </button>
    </div>
  </div>
        `;
    wordContainer.append(wordCard)
  })
}
const displayLesson = (lessons) => {
  const lessonContainer = document.getElementById('lesson-container');

  lessonContainer.innerHTML = '';

  for (const lesson of lessons) {
    const btnDiv = document.createElement('div');
    btnDiv.innerHTML = `
        <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"><a class=""><i class="fa-solid fa-arrow-right-from-bracket"></i>Lesson -${lesson.level_no}</a></button>
        `;
    lessonContainer.append(btnDiv);
  }

}
loadLesson();

document.getElementById('search-btn').addEventListener('click', () => {
  const input = document.getElementById('input-search');
  const searchValue = input.value.trim().toLowerCase();

  fetch('https://openapi.programming-hero.com/api/words/all')
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      const filterWords = allWords.filter((word) => 
        word.word.toLowerCase().includes(searchValue)
      );
      displayLevelWord(filterWords);
    })
  
});


// for more milribi