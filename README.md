# Al Harith Irsheadat, interior design portfolio

A static website: plain HTML, CSS and JavaScript, with no build step.

```
index.html          the whole page (English text inline, Arabic in data-ar="...")
css/style.css       colours, fonts, layout
js/main.js          language switch, project list preview, image viewer
assets/img/...      renders and plans, one folder per project
assets/video/...    restaurant walkthrough (H.264, 1080p)
```

## Publish on GitHub Pages

1. Create a free account at github.com and sign in.
2. Create a new repository (the + button at the top right, then "New repository").
   - To get the address `https://USERNAME.github.io`, name the repository `USERNAME.github.io`.
   - Any other name, for example `portfolio`, gives `https://USERNAME.github.io/portfolio`.
   - Set it to Public, then click "Create repository".
3. On the new repository page, click "uploading an existing file".
4. Unzip the portfolio on your computer. Open the folder and drag **everything inside it**
   (index.html, css, js, assets, README.md, .nojekyll) into the browser window.
   index.html has to sit at the top level of the repository, not inside another folder.
5. Click "Commit changes" and wait for the upload to finish.
6. Go to Settings, then Pages. Under "Build and deployment", set Source to "Deploy from a branch",
   pick the `main` branch and the `/ (root)` folder, and click Save.
7. After a minute or two the address appears at the top of the Pages screen.

Hidden files: .nojekyll starts with a dot, so macOS and Windows may hide it.
The site works without it.

## Editing

- English text sits between the tags in index.html. The Arabic version of the same text is in
  the `data-ar="..."` attribute on that tag. Change both.
- To add a photo to a project, put a large version (about 1600 px wide) and a small version
  (about 800 px wide, ending in `-sm.jpg`) in that project's folder, then copy one of the
  `<figure>` lines in its gallery and change the file names and the alt text.
- Upload changed files the same way (Add file, then Upload files). The site updates within
  a minute or two.
