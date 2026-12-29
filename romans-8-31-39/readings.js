const readings = [
  {
    range:'31-32', ref:'Verse 31',
    passage:document.querySelector('.words').innerHTML.trim(),
    title:"The Father's gift",
    reflection:"Paul has just traced God's purpose for His people from eternity to glory. Now he points to the cross. The Father who gave His own Son for us will surely give us all we need to become like Christ and share His glory.",
    question:'Which need feels hardest to bring to the Father today?',
    prayer:"Father, when we wonder whether You care for us, bring the cross to mind. Teach us to ask freely for what we need and to trust Your wisdom when the answer is slow in coming. In Jesus' name, amen."
  },
  {
    range:'33-34', ref:'Verses 33-34',
    passage:"<blockquote><span>Who will bring a charge</span><span>against God's elect?</span><em><span>God is the one who justifies;</span><span>who is the one who condemns?</span></em></blockquote>",
    title:'The Judge who justifies',
    reflection:"What if the charge against us is true? God knows every sin we can name, yet He declares His people righteous in Christ. The One who bore our judgment died, rose again, and now pleads for us at the Father's right hand.",
    question:'What confessed sin are you still trying to pay for?',
    prayer:"Father, forgive us for trying to earn Your pardon by punishing ourselves. Help us confess our sins honestly, rest in the righteousness of Your Son, and make amends where we have wronged others. In Jesus' name, amen."
  },
  {
    range:'35-37', ref:'Verse 37',
    passage:'<blockquote><span>But in all these things</span><span>we overwhelmingly conquer</span><em><span>through Him who loved us.</span></em></blockquote>',
    title:'Love amid suffering',
    reflection:"Can persecution or hunger separate us from Christ? Paul draws on the lament of Psalm 44:22. God's people have long faced death for His sake. Even when faithfulness costs them their lives, Christ's love holds them fast. That is their victory.",
    question:'Whose suffering could you share today by sitting with them and listening?',
    prayer:"Lord Jesus, You know what it costs to obey through suffering. Give us courage to remain faithful when we are afraid. Help us bear one another's burdens and weep with those who weep. Amen."
  },
  {
    range:'38-39', ref:'Verse 39',
    passage:'<blockquote><span>... nor any other created thing,</span><span>will be able to separate us from</span><em><span>the love of God, which is</span><span>in Christ Jesus our Lord.</span></em></blockquote>',
    title:'Held through death itself',
    reflection:"Paul names the boundaries of our lives, then searches the whole created order for anything that could tear us away from God's love. He finds nothing. Our confidence rests in the risen Christ, who has already passed through death for us.",
    question:'Which fear about tomorrow can you name before the Lord right now?',
    prayer:'Father, You know the future we fear and the limits of our strength. When we cannot see what lies ahead, help us remember that we belong to Your Son, even in death. In His name, amen.'
  }
];

// Printed folios differ from the PDF viewer page numbers. Keys match the reading ranges.
const commentary = {
  "author": "John Evans",
  "volume": 6,
  "entries": {
    "31-32": {
      "ref": "Romans 8:31-32",
      "quote": "argue against our fears of want",
      "summary": "Evans follows Paul's argument from the greater gift to the smaller. The Father gave His Son for us while we were enemies. Now that we are His children, we can trust His wisdom about what we need on the way to our inheritance.",
      "page": 736,
      "pdfPage": 744
    },
    "33-34": {
      "ref": "Romans 8:33-34",
      "quote": "a plea which cannot be overruled",
      "summary": "Evans imagines the accusations coming from God's law, our own conscience, and the devil. To answer them, he asks who sits as Judge. The very God we offended has justified us, and the Christ who died for us now pleads our cause.",
      "page": 736,
      "pdfPage": 744
    },
    "35-37": {
      "ref": "Romans 8:35-37",
      "quote": "A strange way of conquering",
      "summary": "How can people who die for their faith be called conquerors? Evans points to the cross, where Christ triumphed even as His enemies put Him to death. Those who suffer for Him share in His victory as His Spirit gives them strength to endure.",
      "page": 738,
      "pdfPage": 746
    },
    "38-39": {
      "ref": "Romans 8:38-39",
      "quote": "Time shall not separate us, eternity shall not.",
      "summary": "Evans distinguishes the pain we feel today from the fear of what might happen tomorrow. Time can take away what we now enjoy. Yet when tomorrow becomes today, we will find that the love of Christ has come with us.",
      "page": 739,
      "pdfPage": 747
    }
  }
};
