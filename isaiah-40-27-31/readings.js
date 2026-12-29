const readings = [
  {
    range:'40:27', ref:'Verse 27',
    passage:document.querySelector('.words').innerHTML.trim(),
    question:"What has been hardest to tell the Lord about this season of waiting?",
    prayer:"Father, You know the fears we find hard to put into words. When the days pass and our prayers seem unanswered, help us speak honestly to You. Keep us near to You for Jesus' sake. Amen."
  },
  {
    range:'40:28', ref:'Verse 28',
    passage:'<blockquote><span>The Everlasting God, Yahweh,</span> <span>the Creator of the ends</span> <span>of the earth,</span> <em><span>Does not become weary or tired.</span> <span>His understanding is unsearchable.</span></em></blockquote>',
    question:"Which of tomorrow's concerns can we entrust to our Creator before we go to sleep tonight?",
    prayer:"Everlasting God, You made the stars and call each one by name. We grow tired trying to see how things will turn out. Give us rest tonight in the wisdom with which You govern all things. Amen."
  },
  {
    range:'40:29–30', ref:'Verse 29',
    passage:'<blockquote><span>He gives power to the weary,</span> <em><span>And to him who lacks vigor</span> <span>He increases might.</span></em></blockquote>',
    question:"Isaiah says even the young stumble. Where do we need help today, and how could we bear one another's burdens?",
    prayer:"Father, forgive us for pretending we can manage on our own. Give us the humility to ask for help and the kindness to notice when someone beside us is tired. Strengthen us by Your Spirit to serve one another. Amen."
  },
  {
    range:'40:31', ref:'Verse 31',
    passage:'<blockquote><span>Yet those who hope in Yahweh</span> <span>Will gain new power;</span> <em><span>They will mount up</span> <span>with wings like eagles; ...</span></em></blockquote>',
    question:"What would it look like to walk by faith today, even if our circumstances stay the same?",
    prayer:"Father, You raised Jesus from the dead and have promised to raise us with Him. While we wait for that day, give us strength to walk with You through this one. In Christ's name, amen."
  }
];

// Use the same four meditations in the outline and in the illustrated reader.
const outline=document.getElementById('outline');
outline.querySelectorAll('li').forEach((item,i)=>{
  const button=item.querySelector('button');
  const reading=readings[i];
  reading.title=button.querySelector('span').textContent;
  reading.reflection=item.querySelector('p').textContent;
  button.onclick=()=>{
    outline.close();
    show(i,'reflect');
  };
});
readings[0].reflection=outline.querySelector('#setting').textContent+' '+readings[0].reflection;
readings[3].reflection+=' '+outline.querySelector('#assurance').textContent;
document.getElementById('outlineButton').onclick=()=>{
  outline.showModal();
  outline.scrollTop=0;
};

// Printed folios differ from the PDF viewer page numbers.
const commentary = {
  "author": "Matthew Henry",
  "volume": 4,
  "entries": {
    "40:27": {
      "ref": "Isaiah 40:27",
      "quote": "a people in covenant with him",
      "summary": "Why does Isaiah call the people both Jacob and Israel? Henry points out that both names belonged to their father Jacob. In his own troubles Jacob had known God's kindness. Even the names God calls them recall His faithfulness.",
      "page": 395,
      "pdfPage": 405
    },
    "40:28": {
      "ref": "Isaiah 40:28",
      "quote": "that power is never exhausted",
      "summary": "Henry invites us to consider the work God is doing even now. He upholds the whole creation without tiring. When His church is at its lowest and we can see no way forward, He still knows how to help her.",
      "page": 396,
      "pdfPage": 406
    },
    "40:29–30": {
      "ref": "Isaiah 40:29–30",
      "quote": "strong in the Lord",
      "summary": "Henry writes of people who dread a duty or fear what they may have to suffer. God sometimes restores strength to a tired body. He also gives inward courage by His grace to people who know how little strength they have.",
      "page": 396,
      "pdfPage": 406
    },
    "40:31": {
      "ref": "Isaiah 40:31",
      "quote": "renew their strength as their work is renewed",
      "summary": "Henry compares God's daily provision to fresh oil for a lamp. One day may call for hard work, another for patient endurance. The Lord who gives His people strength to soar also sustains them in the ordinary work of walking with Him.",
      "page": 397,
      "pdfPage": 407
    }
  }
};
