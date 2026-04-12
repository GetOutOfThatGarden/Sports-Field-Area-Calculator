import fs from 'fs';
fetch('https://geminicli.com/docs/cli/creating-skills/')
  .then(res => res.text())
  .then(text => fs.writeFileSync('guide.html', text));
