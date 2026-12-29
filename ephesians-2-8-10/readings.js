const readings = [
  {
    range:'2:8', ref:'Verse 8',
    passage:document.querySelector('.words').innerHTML.trim(),
    question:"When your faith feels weak, what has Christ done that you can still rest on?",
    prayer:"Father, while we were dead in sin, You made us alive with Your Son. Thank You for giving us faith to receive Him. When we doubt, turn our eyes again to our crucified and risen Savior. Amen."
  },
  {
    range:'2:9', ref:'Verse 9',
    passage:'<blockquote><span>not of works,</span> <em><span>so that no one</span> <span>may boast.</span></em></blockquote>',
    question:"Whose faults are you quick to notice when you want to feel better about yourself?",
    prayer:"Lord, have mercy on us. We confess how easily we measure our goodness against another person's failures. Forgive our pride for Jesus' sake. Teach us to rejoice when we see Your grace at work in someone else. Amen."
  },
  {
    range:'2:10a', ref:'Verse 10a',
    passage:'<blockquote><span>For we are</span> <span>His workmanship,</span> <em><span>created in Christ Jesus</span> <span>for good works,</span></em></blockquote>',
    question:"What change have you seen in one another that you can thank God for today?",
    prayer:"Father, You know how slowly we change and how much sin remains in us. By Your Spirit, renew our minds and soften our hearts. Help us recognize Your work in one another and give You the praise. Amen."
  },
  {
    range:'2:10b', ref:'Verse 10b',
    passage:'<blockquote><span>which God prepared</span> <span>beforehand so that</span> <em><span>we would walk in them.</span></em></blockquote>',
    question:"Who could use a meal, a visit, or a helping hand this week? What can we do together?",
    prayer:"Father, give us eyes to see the needs close to home. Make us willing to share our time, our table, and the work of our hands. May our neighbors taste something of Your kindness in Christ. Amen."
  }
];

// The outline is also the text of the four individual reflections.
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
readings[0].reflection = outline.querySelector('#setting').textContent + ' ' + readings[0].reflection;
document.getElementById('outlineButton').onclick = () => {
  outline.showModal();
  outline.scrollTop = 0;
};

// The preface to Volume VI (PDF p. 15) credits the Ephesians exposition to Rosewell.
const commentary = {
  "author": "Samuel Rosewell",
  "volume": 6,
  "entries": {
    "2:8": {
      "ref": "Ephesians 2:8",
      "quote": "the free undeserved goodness and favour of God",
      "summary": "Rosewell traces our salvation back to God's love for sinners. Through faith we receive the blessings Christ has won. If we ask where that faith came from, Rosewell leads us back to the same giver. God gives us both faith and salvation.",
      "page": 1206,
      "pdfPage": 1214
    },
    "2:9": {
      "ref": "Ephesians 2:9",
      "quote": "all boasting is excluded",
      "summary": "Rosewell asks what we could point to in ourselves to explain why God saved us. Neither our natural abilities nor anything we have done could deserve such mercy. When we tell the story of our conversion, all the praise belongs to the Lord.",
      "page": 1206,
      "pdfPage": 1214
    },
    "2:10a": {
      "ref": "Ephesians 2:10a",
      "quote": "The new man is a new creature",
      "summary": "God made us in the first place. Rosewell explains that Paul is describing a second work of creation here. God gives us new life on the strength of what Christ did and suffered for us, through the work of His Spirit.",
      "page": 1207,
      "pdfPage": 1215
    },
    "2:10b": {
      "ref": "Ephesians 2:10b",
      "quote": "we should be fruitful in them",
      "summary": "Rosewell sees a double kindness here. God appoints good works for His people and prepares His people to do them. He teaches us His will and gives us the help of His Spirit so that we can persevere in obedience.",
      "page": 1208,
      "pdfPage": 1216
    }
  }
};
