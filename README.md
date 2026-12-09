# Al Harith Irsheadat, interior design portfolio

A static website: plain HTML, CSS and JavaScript, with no build step.

```
index.html              home: hero, projects, about, contact
kitchen.html            one page per project
study.html
dining.html
suite.html
restaurant.html
css/style.css           colours, fonts, layout
js/main.js              English/Arabic switch, image viewer
assets/img/<project>/   renders and plans
assets/video/           restaurant walkthrough:
                          restaurant-walkthrough-4k.mp4  4K, AV1 (Chrome, Edge, Firefox, new Safari)
                          restaurant-walkthrough.mp4     1080p, H.264 (every other browser)
```

The browser picks the 4K file when it can play it, and falls back to the 1080p file otherwise.

## Updating the site on GitHub

1. Open the repository on github.com.
2. Click "Add file", then "Upload files".
3. Unzip the new version. Open the folder, select everything inside it and drag it onto the page.
   Files with the same name replace the old ones.
4. Wait until every file is listed (the two videos take longest), then click "Commit changes".
5. The site updates within a minute or two. If you still see the old version, press Ctrl + F5.

## Editing text

English text sits between the tags. The Arabic version of the same text is in the
`data-ar="..."` attribute on that tag. Change both.
