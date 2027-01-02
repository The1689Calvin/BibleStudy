const readings = [
  {
    range:'1-2',ref:'Verses 1-2',image:'Pilgrims lift their eyes to the heights as they climb a rocky pass.',
    passage: document.querySelector(".words").innerHTML.trim(),
    title:'The Maker of the mountains',
    reflection:'The pilgrim can see the mountains. He cannot see the whole road ahead. Yet he knows the name of the One who made those mountains. We can speak that name while we wait for answers.',
    question:'What are you longing to know today? What do you already know about the God who hears you?',
    prayer:'Father, You made the heavens and the earth. You know what we need before we ask. When all we can see is the climb ahead, lift our eyes to You. Help us trust You as we wait. In Jesus\' name, amen.'
  },
  {
    range:'3-4',ref:'Verse 4',image:'A traveler sleeps beside a camp under the stars.',
    passage:'<blockquote><span>Behold, He who keeps Israel</span><em><span>Will not slumber</span><span>and will not sleep.</span></em></blockquote>',
    title:'While you sleep',
    reflection:'In verse 3 the psalmist looks down at a single foot on a rough path. In verse 4 he looks out over all Israel. The same God keeps watch over His people and attends to each unsteady step.',
    question:'When you lie down tonight, what care can you leave in His hands?',
    prayer:'Father, You know how tired we are. Even when we lie awake, we are in Your care. Give us rest tonight, and keep those we love when we cannot be beside them. In Jesus\' name, amen.'
  },
  {
    range:'5-6',ref:'Verse 5',image:'A traveler shelters from the midday sun in the shadow of a rock.',
    passage:'<blockquote><span>Yahweh is your keeper;</span><em><span>Yahweh is your shade</span><span>on your right hand.</span></em></blockquote>',
    title:'Shade along the way',
    reflection:'Shade helps a traveler only when it falls where he stands. Verses 5 and 6 bring God\'s care that close, day and night. Christ, our great High Priest, knows our weakness and welcomes us to seek mercy today (Hebrews 4:14-16).',
    question:'What particular mercy do you need from Christ in this hour?',
    prayer:'Lord Jesus, You know our weakness. Give us patience with one another and grace for the work of this day. Help us to notice the weary person beside us and to share the kindness we have received from You. Amen.'
  },
  {
    range:'7-8',ref:'Verse 8',image:'A father embraces his children at the gate on his return.',
    passage:'<blockquote><span>Yahweh will keep your</span><span>going out and your coming in</span><em><span>From now until forever.</span></em></blockquote>',
    title:'Kept all the way home',
    reflection:'What does it mean for God to keep our souls when suffering comes? Jesus prayed for His people to be kept from the evil one (John 17:15). He died and rose again. Even death cannot separate us from His love (Romans 8:38-39).',
    question:'How does belonging to Christ forever change the way you face tomorrow?',
    prayer:'Father, go with us when we leave this place. Whatever news we carry home, keep us trusting in Your Son. Thank You that His life is our life, now and forever. Bring us safely home to You. Amen.'
  }
];

// Printed folios differ from the PDF viewer page numbers. Keys match the reading ranges.
const commentary = {
  "author": "Matthew Henry",
  "volume": 3,
  "entries": {
    "1-2": {
      "ref": "Psalm 121:1-2",
      "quote": "look beyond instruments to God",
      "summary": "Henry asks where our eyes stop when we look for help. The hills might stand for powerful people we hope will come to our aid. Even when help comes through a friend, the Maker of heaven and earth is the One who made that friend able to help.",
      "page": 1348,
      "pdfPage": 1357
    },
    "3-4": {
      "ref": "Psalm 121:3-4",
      "quote": "he is never weary",
      "summary": "Henry notices how the psalm moves from one traveler's foot to all Israel. A shepherd who guards a flock cares for each sheep in it. The same wisdom and power that preserve the whole church attend to the believer who lies awake tonight.",
      "page": 1349,
      "pdfPage": 1358
    },
    "5-6": {
      "ref": "Psalm 121:5-6",
      "quote": "The right hand is the working hand",
      "summary": "Henry pauses over the place where the shade falls. God's help is close at hand as His people go about their duties. Henry thinks of Israel on the march, sheltered from the desert sun by the cloud and kept through the night by the fire.",
      "page": 1350,
      "pdfPage": 1359
    },
    "7-8": {
      "ref": "Psalm 121:7-8",
      "quote": "a protection for life, never out of date",
      "summary": "Henry sees a lifetime in the rhythm of leaving home and returning. A worker goes out in the morning and comes home at dusk. So the Lord accompanies His people through their years of labor and brings them home to rest when their work is done.",
      "page": 1351,
      "pdfPage": 1360
    }
  }
};
