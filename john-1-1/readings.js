// Keep John's whole sentence in view as each clause receives emphasis.
const verse = document.querySelector('.words blockquote');
const outline = document.getElementById('outline');
const readings = [
  {
    range:'1:1a', ref:'First clause', theme:'#071b30',
    question:"When you picture the night sky, what does it tell you about the One who came to save you?",
    prayer:"Lord Jesus, You were there before the first star shone. You made the heavens, yet You took on our flesh to save us. When our troubles fill our thoughts, help us remember who holds us. Amen."
  },
  {
    range:'1:1b', ref:'Second clause',
    question:"How does Jesus' prayer for His people comfort you when you feel alone?",
    prayer:"Father, You loved Your Son before the world began. Thank You for giving us to Him and sending Him to bring us home. When we feel alone, remind us of His prayer that we might be with Him. Amen."
  },
  {
    range:'1:1c', ref:'Third clause',
    question:"What would it mean to call Jesus your Lord in a decision you face today?",
    prayer:"Lord Jesus, we confess with Thomas that You are our Lord and our God. Forgive us for trusting our own judgment above Your Word. By Your Spirit, teach us to worship You in the choices we make today. Amen."
  }
];

outline.querySelectorAll('li').forEach((item, i) => {
  const button = item.querySelector('button');
  const copy = verse.cloneNode(true);
  copy.querySelectorAll('button').forEach((clause, n) => {
    clause.setAttribute('aria-pressed', String(n === i));
  });
  readings[i].passage = copy.outerHTML;
  readings[i].title = button.querySelector('span').textContent;
  readings[i].reflection = item.querySelector('p').textContent;
  button.onclick = () => {
    outline.close();
    show(i, 'reflect');
  };
});
document.getElementById('outlineButton').onclick = () => {
  outline.showModal();
  outline.scrollTop = 0;
};

// The shared reader replaces the verse when moving between readings.
verse.parentElement.addEventListener('click', event => {
  const clauses = () => event.currentTarget.querySelectorAll('blockquote button');
  const i = Array.from(clauses()).indexOf(event.target);
  if(i < 0) return;
  show(i);
  if(event.detail === 0) clauses()[i].focus({preventScroll:true});
});

const commentary = {
  "author": "Matthew Henry",
  "volume": 5,
  "entries": {
    "1:1a": {
      "ref": "John 1:1a",
      "quote": "He that was in the beginning never began",
      "summary": "Henry draws attention to one little word, \"was.\" When time began, the Word already existed. We can trace the world back to its first moment. We can never find a first moment for the Son.",
      "page": 1463,
      "pdfPage": 1469
    },
    "1:1b": {
      "ref": "John 1:1b",
      "quote": "a glory and happiness which Christ had with God",
      "summary": "Henry asks us to consider the joy of this fellowship. The Son delighted in the Father, and the Father delighted in His Son. Their love for one another reaches back beyond creation.",
      "page": 1463,
      "pdfPage": 1469
    },
    "1:1c": {
      "ref": "John 1:1c",
      "quote": "the same in substance, for he was God",
      "summary": "Henry reads the last two clauses together. The Son is distinct from the Father and fully shares His divine nature. What does this mean when we tell others about Jesus? Henry says that when we invite someone to come to Christ, we invite them to come to God.",
      "page": 1463,
      "pdfPage": 1469
    }
  }
};
