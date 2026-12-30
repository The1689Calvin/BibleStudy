const readings = [
  {
    range:'2:1–2', ref:'Verses 1–2',
    passage:document.querySelector('.words').innerHTML.trim(),
    question:"Where are you tempted to let what everyone else does decide how you live?",
    prayer:"Father, we confess how easily we follow the crowd. Thank You for giving life to sinners who could never raise themselves. When obedience to Christ sets us apart, give us courage to follow Him together. Amen."
  },
  {
    range:'2:3', ref:'Verse 3',
    passage:'<blockquote><span>... doing the desires</span> <span>of the flesh and of the mind,</span> <em><span>and were by nature</span> <span>children of wrath,</span> <span>even as the rest.</span></em></blockquote>',
    question:"Which desire do you excuse in yourself but quickly condemn in someone else?",
    prayer:"Holy Father, You know the thoughts we hide and the sins we excuse. We deserve Your judgment. Thank You that Christ bore the curse for us. Lead us to confess our sins and to show mercy to one another. Amen."
  },
  {
    range:'2:4–5', ref:'Verses 4–5',
    passage:'<blockquote><span>But God, being rich in mercy</span> <span>... even when we were dead</span> <span>in our transgressions,</span> <em><span>made us alive together</span> <span>with Christ ...</span></em></blockquote>',
    question:"When you wonder why God would love you, where does Paul tell you to look?",
    prayer:"Father, You loved us while we were still dead in sin. Thank You for joining us to Your risen Son by Your Spirit. When we despair of someone we love, help us remember Your mercy and keep praying. Amen."
  },
  {
    range:'2:6–7', ref:'Verse 6',
    passage:'<blockquote><span>and raised us up with Him,</span> <span>and seated us with Him</span> <em><span>in the heavenly places</span> <span>in Christ Jesus, ...</span></em></blockquote>',
    question:"How might we speak about our future if we began with the kindness God has already shown us in Christ?",
    prayer:"Father, our Savior reigns at Your right hand. When our troubles fill our view, remind us where He is and that we belong to Him. Teach us to look forward to the day You will raise our bodies in glory. Amen."
  }
];

// Keep the outline and the individual reflections in step.
const outline = document.getElementById('outline');
outline.querySelectorAll('li').forEach((item, i) => {
  const button = item.querySelector('button');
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

// The preface to Volume VI (PDF p. 15) credits the Ephesians exposition to Rosewell.
const commentary = {
  "author": "Samuel Rosewell",
  "volume": 6,
  "entries": {
    "2:1–2": {
      "ref": "Ephesians 2:1–2",
      "quote": "Sin is the death of the soul.",
      "summary": "Rosewell points to the order of the verses. Paul first describes the Ephesians' inward condition and then shows how it came out in daily life. Cut off from God, the source of life, they readily followed the world and its ruler.",
      "page": 1204,
      "pdfPage": 1212
    },
    "2:3": {
      "ref": "Ephesians 2:3",
      "quote": "children of God and heirs of glory",
      "summary": "Rosewell hears Paul include his fellow Jews alongside the Gentiles. Both share the same sinful nature from birth, and both deserve God's wrath. That is why Rosewell urges every sinner to seek the grace by which God brings us into His family.",
      "page": 1205,
      "pdfPage": 1213
    },
    "2:4–5": {
      "ref": "Ephesians 2:4–5",
      "quote": "inexpressibly great and inexhaustibly rich",
      "summary": "Rosewell uses the image of a spring. Trace every stream of mercy back to its source and you come to God's eternal love. His mercy reaches us in the misery of our rebellion, and He gives us life in His Son.",
      "page": 1206,
      "pdfPage": 1214
    },
    "2:6–7": {
      "ref": "Ephesians 2:6–7",
      "quote": "their raised and exalted head",
      "summary": "How can Paul speak of our future as though it has already happened? Rosewell points to our union with Christ. As the head of His people, Christ has already entered glory. His place there assures us that we will follow Him.",
      "page": 1207,
      "pdfPage": 1215
    }
  }
};
