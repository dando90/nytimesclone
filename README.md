# React New York Times Website Clone
## Table of Contents
1. [General Info](#general-info)
2. [Technologies](#technologies)
3. [Usage and testing](#usage-and-testing)
## General Info
***
This React single-page demo uses original fictional articles from a bundled JSON file because the New York Times API access used by the project is being phased out.
## Technologies
***
A list of technologies used within the project:
* [Html, JSX]: creation of pages and component models
* [CSS]: for styling
* [Javascript, React]: entire application
* [Context API]: state management

The original API integration is preserved in Git history. See the [Axios request](https://github.com/dando90/nytimesclone/blob/1fa736b9318083348c7304a91c4147004c68fceb/src/useAxios.js#L1-L25) and the [API key configuration](https://github.com/dando90/nytimesclone/blob/1fa736b9318083348c7304a91c4147004c68fceb/src/config.js#L1-L10).

## Usage and testing
***
Run `npm ci` and `npm start`. No API key or `.env` file is required.

1. Open [the local home page](http://localhost:3000/projects/nytimesclone/) and check that fictional articles appear.
2. Select World from the menu, then reload [the World section](http://localhost:3000/projects/nytimesclone/section/world) to verify direct access.
3. Open Today's Paper from the menu to check the sample edition.

Run `npm run build` to generate the production files in `build/`. Asset paths and routes are already configured for [the production location](https://www.stefanochiabrando.com/projects/nytimesclone/).
