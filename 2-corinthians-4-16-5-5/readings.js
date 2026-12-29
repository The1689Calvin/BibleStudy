const readings = [
  {
    range:'4:16', ref:'2 Cor. 4:16',
    passage:document.querySelector('.words').innerHTML.trim(),
    title:'Day by day',
    reflection:"What keeps Paul preaching when it costs him so much? He has just told us that the God who raised Jesus will raise us with Him (4:14). Even as Paul's body wears out, God renews his faith in that promise each day.",
    question:'When your strength ran low this week, how did the Lord help you trust Him?',
    prayer:"Father, You know how tired we are and how easily we lose heart. Remind us today that You raised Jesus from the dead. Give us faith to trust Him through the next hour and patience to care for one another. Amen."
  },
  {
    range:'4:17-18', ref:'2 Cor. 4:17',
    passage:'<blockquote><span>For our momentary, light</span> <span>affliction is working out for us</span> <em><span>an eternal weight of glory</span> <span>far beyond all comparison,</span></em></blockquote>',
    title:'The weight of glory',
    reflection:"Earlier in this letter Paul recalls a burden so heavy that he despaired of life (1:8). How can he call it light? He weighs it against the glory Christ has secured for us. Even this grief, in God's hands, serves our eternal good.",
    question:"What sorrow would you like someone to sit with you and pray about today?",
    prayer:"Father, we can see what we have lost. Help us trust You for the glory we cannot yet see. Give us the tenderness to weep with those who grieve and the patience to stay beside them. In Jesus' name, amen."
  },
  {
    range:'5:1-3', ref:'2 Cor. 5:1',
    passage:'<blockquote><span>... we have a building</span> <span>from God,</span> <em><span>a house not made with hands,</span> <span>eternal in the heavens.</span></em></blockquote>',
    title:'When the tent comes down',
    reflection:"A tent gives shelter for a season. Paul knows his body, too, will wear out. He longs to be clothed with the body God will give him at the resurrection. The risen Christ will make even these frail bodies like His own (Philippians 3:21).",
    question:'How might that promise shape the way you care for a failing body, your own or someone else\'s?',
    prayer:"Lord Jesus, You rose bodily from the grave. When illness or age makes ordinary tasks hard, help us receive care with gratitude and give it with gentleness. Keep us looking to the day You will raise us in glory. Amen."
  },
  {
    range:'5:4-5', ref:'2 Cor. 5:5',
    passage:'<blockquote><span>Now He who prepared us</span> <span>for this very purpose is God,</span> <em><span>who gave to us the Spirit</span> <span>as a pledge.</span></em></blockquote>',
    title:"The Spirit as a pledge",
    reflection:"The first sheaf of wheat is already part of the harvest. In Romans 8:23 Paul speaks of the Spirit as the first fruits. Here the Spirit is God's pledge that one day life will swallow up all that is mortal in us.",
    question:"How does knowing the Spirit dwells in you shape your prayers on a day when you can only groan?",
    prayer:"Father, thank You for giving us Your Holy Spirit. When we can only groan, help us remember that He dwells in us. As we wait for the resurrection, teach us to comfort one another with Your promise. In Christ's name, amen."
  }
];

// Printed folios differ from the PDF viewer page numbers. Keys match the reading ranges.
const commentary = {
  "author": "Daniel Mayo",
  "volume": 6,
  "entries": {
    "4:16": {
      "ref": "2 Corinthians 4:16",
      "quote": "Where the good work is begun there is more work to be done",
      "summary": "Mayo observes that even the most mature Christian needs daily renewal. A sick body and a growing faith can belong to the same person. He sees a particular mercy when the very trial that weakens the body becomes an occasion for growth in the soul.",
      "page": 1072,
      "pdfPage": 1080
    },
    "4:17-18": {
      "ref": "2 Corinthians 4:17-18",
      "quote": "the balance of the sanctuary",
      "summary": "Mayo pictures two pans of a scale. In one Paul places all he has suffered. In the other he places the glory God has promised. Faith brings the unseen weight into the reckoning, and suddenly the comparison looks very different.",
      "page": 1072,
      "pdfPage": 1080
    },
    "5:1-3": {
      "ref": "2 Corinthians 5:1-3",
      "quote": "such as have walked with God here shall dwell with God for ever.",
      "summary": "Mayo invites us to picture a tent coming down. Someone draws out the pegs and loosens the ropes. That is how fragile our earthly dwelling is. The believer who grieves its loss can also long for the permanence of the Father's house.",
      "page": 1074,
      "pdfPage": 1082
    },
    "5:4-5": {
      "ref": "2 Corinthians 5:4-5",
      "quote": "an earnest is part of payment, and secures the full payment.",
      "summary": "Mayo uses the old word earnest for a first payment that guarantees the rest. The comfort the Spirit gives us today is already a taste of the comfort we will enjoy forever. God is preparing us for that life even as we wait for it.",
      "page": 1075,
      "pdfPage": 1083
    }
  }
};
