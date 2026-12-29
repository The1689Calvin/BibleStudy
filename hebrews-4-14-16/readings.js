const readings = [
  {
    range:'4:14', ref:'Verse 14',
    passage:document.querySelector('.words').innerHTML.trim(),
    title:'He pleads for us',
    reflection:"Aaron carried the names of Israel's tribes over his heart as he entered the holy place (Exodus 28:29). Jesus, the Son of God, has entered heaven itself to appear for us (Hebrews 9:24). We can hold fast to our confession because our Priest lives to plead for us.",
    question:"When your faith feels weak, what does it mean to you that Jesus is praying for you?",
    prayer:"Father, when we struggle to find words to pray, remind us that Your Son speaks for us. Give us courage to confess His name when it would be easier to keep quiet. Keep us faithful to Him. Amen."
  },
  {
    range:'4:15', ref:'Verse 15',
    passage:'<blockquote><span>For we do not have</span> <span>a high priest who cannot</span> <em><span>sympathize with</span> <span>our weaknesses, ...</span></em></blockquote>',
    title:'He knows our weakness',
    reflection:"Hunger, weariness, and grief were familiar to Jesus. He felt the full force of temptation and remained without sin. When you feel the pull to disobey, you can ask Him for help even while the struggle is fierce (Hebrews 2:18).",
    question:"When you are worn down, which temptation do you most need Christ's help to resist?",
    prayer:"Lord Jesus, You know how quickly weariness turns to impatience in us. When we are tempted to speak harshly, help us pause and call on You. Guard our tongues and teach us to be gentle with one another. Amen."
  },
  {
    range:'4:16a', ref:'Verse 16a',
    passage:'<blockquote><span>Therefore let us</span> <span>draw near with confidence</span> <em><span>to the throne of grace,</span></em></blockquote>',
    title:'The way is open',
    reflection:"Only the high priest could go behind the veil, and only on the Day of Atonement. Jesus offered Himself once for all. Through His blood, every believer can draw near to God, even when shame makes us want to hide (Hebrews 10:10, 19-22).",
    question:'Is there a sin you have been waiting to bring to God until you feel worthy of His welcome?',
    prayer:"Father, You see everything we try to hide. We confess our sins to You and rest in the sacrifice of Your Son. Help us come to You freely, trusting the way He has opened for us. In His name, amen."
  },
  {
    range:'4:16b', ref:'Verse 16b',
    passage:'<blockquote><span>... so that we may</span> <span>receive mercy and find grace</span> <em><span>to help in time of need.</span></em></blockquote>',
    title:'Help for this hour',
    reflection:"Think of the next hard thing you have to do. Perhaps you need to ask forgiveness, sit beside a sickbed, or face another sleepless night. Jesus invites us to ask for mercy where we have sinned and for grace to obey Him in this very hour.",
    question:'What help do you need from the Lord before this day is over?',
    prayer:"Father, You know what lies ahead of us today. Have mercy on us for Jesus' sake. Give us patience while we wait, courage for the next hard thing, and eyes to see who else needs our care. Amen."
  }
];

// Printed folios differ from the PDF viewer page numbers. Keys match the reading ranges.
const commentary = {
  "author": "William Tong",
  "volume": 6,
  "entries": {
    "4:14": {
      "ref": "Hebrews 4:14",
      "quote": "faint types and shadows of Christ",
      "summary": "Tong recalls the day Israel's high priest disappeared from sight behind the veil. That yearly entrance pointed forward to Jesus. Having offered Himself for us on earth, He entered heaven once for all and continues His priestly work there by interceding for us.",
      "page": 1593,
      "pdfPage": 1601
    },
    "4:15": {
      "ref": "Hebrews 4:15",
      "quote": "tenderly concerned for us",
      "summary": "Tong lingers over the tenderness of the exalted Son. Jesus knows the trials of human life by experience. He endured temptation without yielding to it, so we can tell Him the truth about our weakness and trust His compassion.",
      "page": 1594,
      "pdfPage": 1602
    },
    "4:16a": {
      "ref": "Hebrews 4:16a",
      "quote": "There grace reigns",
      "summary": "Tong hears two invitations in the name of the throne. A throne calls for reverence before the King. Grace gives even a sinner courage to approach Him. Through our great High Priest we can speak freely to God as children addressing their Father.",
      "page": 1594,
      "pdfPage": 1602
    },
    "4:16b": {
      "ref": "Hebrews 4:16b",
      "quote": "mercy to pardon all our sins and grace to purify our souls.",
      "summary": "Tong suggests praying today for the hour when we will most need help. Prosperity can tempt us as surely as trouble can. He even encourages us to make a habit of asking God now for the mercy we will need on our last day.",
      "page": 1595,
      "pdfPage": 1603
    }
  }
};
