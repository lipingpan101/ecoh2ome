A static academic website based on [Professor Guan’s Flinders profile](https://www.flinders.edu.au/people/huade.guan). 


## Group news

Edit news.js in GitHub. Copy a complete entry including the trailing comma, change its date (YYYY-MM-DD), category, title and summary, and enter an HTTPS link or leave it empty. Commit to main. All entries become public after deployment, including future dates. The homepage shows the three newest entries.

## Publications

papers.js includes a local selection. Each page load requests up to 1,000 recent Crossref records tagged with Huade Guan’s ORCID. This excludes papers without the identifier and other group members’ independent work. Add missing records to the local selection. Matching DOIs take precedence over duplicate records. No API key, scheduled workflow or build step is required.

Preview locally with python3 -m http.server 8000 and open http://localhost:8000.
