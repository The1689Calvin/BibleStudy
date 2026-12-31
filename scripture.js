'use strict';

// Resolve both named references and short references within a study. Psalm 121
// uses the chapter number alone. Lettered clauses (1a, 1b) open the whole verse.
window.ScriptureLinks = window.ScriptureLinks || (() => {
  const origin = 'https://read.lsbible.org';
  const names = [
    'Genesis|Gen','Exodus|Exod|Ex','Leviticus|Lev','Numbers|Num','Deuteronomy|Deut|Dt',
    'Joshua|Josh','Judges|Judg','Ruth','1 Samuel|1 Sam','2 Samuel|2 Sam',
    '1 Kings|1 Kgs','2 Kings|2 Kgs','1 Chronicles|1 Chr|1 Chron','2 Chronicles|2 Chr|2 Chron',
    'Ezra','Nehemiah|Neh','Esther|Esth','Job','Psalm|Psalms|Ps|Psa','Proverbs|Prov|Pr',
    'Ecclesiastes|Eccl','Song of Solomon|Song of Songs|Song','Isaiah|Isa','Jeremiah|Jer',
    'Lamentations|Lam','Ezekiel|Ezek','Daniel|Dan','Hosea|Hos','Joel','Amos','Obadiah|Obad',
    'Jonah','Micah|Mic','Nahum|Nah','Habakkuk|Hab','Zephaniah|Zeph','Haggai|Hag',
    'Zechariah|Zech','Malachi|Mal','Matthew|Matt|Mt','Mark|Mk','Luke|Lk','John|Jn',
    'Acts','Romans|Rom','1 Corinthians|1 Cor','2 Corinthians|2 Cor','Galatians|Gal',
    'Ephesians|Eph','Philippians|Phil','Colossians|Col','1 Thessalonians|1 Thess',
    '2 Thessalonians|2 Thess','1 Timothy|1 Tim','2 Timothy|2 Tim','Titus|Tit','Philemon|Phlm',
    'Hebrews|Heb','James|Jas','1 Peter|1 Pet','2 Peter|2 Pet','1 John|1 Jn','2 John|2 Jn',
    '3 John|3 Jn','Jude','Revelation|Rev'
  ];
  const books = new Map();
  for(const list of names){
    const aliases = list.split('|');
    for(const alias of aliases) books.set(alias.toLowerCase(), aliases[0]);
  }
  const book = Array.from(books.keys()).join('|').replaceAll(' ', '\\s+');
  const number = String.raw`\d{1,3}`;
  const part = String.raw`(?:${number}:)?${number}[abc]?`;
  const span = String.raw`${part}(?:\s*[-\u2010-\u2015]\s*${part})?`;
  const ranges = String.raw`${span}(?:(?:,\s*|\s+and\s+)${span})*`;
  // Each alternative captures only a reference, leaving punctuation and prose alone.
  const citation = new RegExp(
    String.raw`\b(?:(${book})\.?\s+(${ranges})|(${number}:${ranges})|(?:verses?|vv?\.)\s+(${ranges}))\b`, 'gi'
  );
  const title = document.querySelector('.brand h1')?.textContent.trim() || '';
  const context = title.match(/^(.+?)\s+(\d+)(?=:|$)/);
  const currentBook = context?.[1];
  const chapter = context?.[2];

  function normalize(value){
    return value.replace(/(\d)[abc]\b/gi, '$1').replace(/\s*[-\u2010-\u2015]\s*/g, '-')
      .replace(/,\s*|\s+and\s+/gi, ', ').replace(/:(\d+)-\1(?=,|$)/g, ':$1');
  }

  function configure(anchor, ref){
    ref = normalize(ref);
    anchor.dataset.passage = ref;
    anchor.href = origin + '/?q=' + encodeURIComponent(ref);
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-haspopup', 'dialog');
    const label = anchor.textContent.trim();
    if(!normalize(label).includes(ref)){
      anchor.setAttribute('aria-label', label + ', ' + ref + ' (LSB)');
    }
    anchor.title = 'Read ' + ref + ' (LSB)';
    return anchor;
  }

  function reference(text, ref){
    const a = document.createElement('a');
    a.className = 'scripture-ref';
    a.textContent = text;
    return configure(a, ref);
  }

  // Operate on text nodes only. Preserve markup, listeners, and study navigation.
  function linkify(root, activeChapter = chapter){
    // The reader processes changing text with the active chapter, which may
    // differ from the chapter in the page heading.
    const skip = 'a,button,script,style,svg,code,textarea,select,output,#quiet,#message,[contenteditable]' +
      (root === document.body ? ',#verseLabel,.words,.note-content' : '');
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while(walker.nextNode()){
      if(!walker.currentNode.parentElement.closest(skip)){
        nodes.push(walker.currentNode);
      }
    }
    for(const node of nodes){
      const text = node.data;
      let start = 0;
      const fragment = document.createDocumentFragment();
      for(const match of text.matchAll(citation)){
        const [label, named, coords, local, verses] = match;
        const name = named ? books.get(named.toLowerCase().replace(/\s+/g,' ')) : currentBook;
        if(!name || (verses && !activeChapter)) continue;
        const ref = name + ' ' + (coords || local || activeChapter + ':' + verses);
        fragment.append(text.slice(start,match.index), reference(label,ref));
        start = match.index + label.length;
      }
      if(start){
        fragment.append(text.slice(start));
        node.replaceWith(fragment);
      }
    }
  }

  function reading(label, words, range){
    const activeChapter = range.includes(':') ? range.split(':')[0] : chapter;
    linkify(label, activeChapter);
    if(!label.querySelector('a') && currentBook && range.includes(':')){
      label.replaceChildren(reference(label.textContent, currentBook+' '+range));
    }
    linkify(words, activeChapter);
  }

  // Load the publisher's own LSB Tagger passage card only when requested.
  // A separate native dialog can sit over either an outline or a commentary
  // without closing it, changing the current meditation or losing its scroll.
  function openPassage(link){
    const ref = link.dataset.passage;
    const modal = document.createElement('dialog');
    modal.id = 'passage-viewer';
    modal.setAttribute('aria-label', ref+' (LSB)');
    modal.innerHTML = `
      <div class="passage-header">
        <h2><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 6C9 3.9 5 3.6 2 4.5v15c3-1 7-1 10 1 3-2 7-2 10-1v-15c-3-.9-7-.6-10 1.5v14"/></svg>Legacy Standard Bible</h2>
        <button type="button" aria-label="Close Scripture" autofocus><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
      </div>
      <div class="passage-body">
        <p role="status"></p>
        <iframe title="LSB passage" referrerpolicy="no-referrer"></iframe>
      </div>
      <a class="passage-source" target="_blank" rel="noopener noreferrer">Open on LSBible.org
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 18 18 6M7 6h11v11"/></svg>
      </a>`;
    const frame = modal.querySelector('iframe');
    const status = modal.querySelector('[role="status"]');
    const close = modal.querySelector('button');
    const source = modal.querySelector('.passage-source');
    source.href = link.href;
    frame.title = ref + ' (LSB)';
    status.textContent = 'Loading ' + ref + '...';
    function unavailable(){
      clearTimeout(timer);
      frame.hidden = true;
      status.hidden = false;
      status.textContent = 'Unable to display ' + ref + ' here. Try opening the passage on LSBible.org.';
    }
    function loaded(){
      status.hidden = true;
      frame.hidden = false;
      frame.classList.add('ready');
      clearTimeout(timer);
    }
    function resize(event){
      if(event.origin !== origin || event.source !== frame.contentWindow) return;
      const data = event.data;
      if(!data || data.source !== 'lsb-reftagger') return;
      if(data.notFound){unavailable();return}
      if(Number.isFinite(data.height)){
        frame.style.height = Math.min(560, Math.max(100, Math.ceil(data.height))) + 'px';
        loaded();
      }
    }
    const timer = setTimeout(unavailable, 14000);
    window.addEventListener('message', resize);
    frame.addEventListener('error', unavailable);
    // A browser also fires iframe load on network failures. Wait for the
    // publisher's size message before revealing the passage.
    close.onclick = () => modal.close();
    modal.onclick = event => {
      if(event.target !== modal) return;
      const b = modal.getBoundingClientRect();
      if(event.clientX<b.left || event.clientX>b.right || event.clientY<b.top || event.clientY>b.bottom) modal.close();
    };
    modal.onclose = () => {
      clearTimeout(timer);
      window.removeEventListener('message',resize);
      modal.remove();
      if(link.isConnected) link.focus({preventScroll:true});
    };
    frame.src = origin + '/ref-tagger?ref=' + encodeURIComponent(ref) +
      '&theme=sepia&size=18&leading=1.55&verseNumbers=true&sectionHeadings=false&redLetters=false';
    document.body.append(modal);
    modal.showModal();
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-passage]');
    if(!link || !window.HTMLDialogElement?.prototype.showModal || event.defaultPrevented || event.button !== 0 ||
       event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    openPassage(link);
  });
  // Include new study cards and sections without maintaining a list of layouts.
  linkify(document.body);
  if(title){
    document.querySelectorAll('.full, #source .read-link').forEach(a => configure(a, a.dataset.passage || title));
  }
  return {reading, linkify};
})();
