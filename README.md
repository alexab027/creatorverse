# WEB103 Prework - _Creatorverse--STEM youtuber edition_

Submitted by: **Alexa Bohanon**

About this web app: **This web app gives a list of all of my favorite math and science educational YouTubers that have helped me expand my knowledge during my first year at MIT.**

Time spent: **5** hours

## Required Features

The following **required** functionality is completed:

<!-- 👉🏿👉🏿👉🏿 Make sure to check off completed functionality below -->

- [x] **A logical component structure in React is used to create the frontend of the app**
- [x] **At least five content creators are displayed on the homepage of the app**
- [x] **Each content creator item includes their name, a link to their channel/page, and a short description of their content**
- [x] **API calls use the async/await design pattern via Axios or fetch()**
- [x] **Clicking on a content creator item takes the user to their details page, which includes their name, url, and description**
- [x] **Each content creator has their own unique URL**
- [x] **The user can edit a content creator to change their name, url, or description**
- [x] **The user can delete a content creator**
- [x] **The user can add a new content creator by entering a name, url, or description and then it is displayed on the homepage**

The following **optional** features are implemented:

- [ ] Picocss is used to style HTML elements
- [x] The content creator items are displayed in a creative format, like cards instead of a list
- [x] An image of each content creator is shown on their content creator card

The following **additional** features are implemented:

- [x] A loading message while the ViewCreator page fetches creator details from supabase
- [x] The website uses a responsive card layout that adjusts to different screen sizes

## Video Walkthrough

Here's a walkthrough of implemented required features:

👉🏿<img src='https://1drv.ms/i/c/29e446ef6176c636/IQA06wvzdT1PSpv5Dh-qZWypAYvIVrj8m-SpSDidOIxuyC8?e=B7s3dh' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with Snipping Tool

## Notes

My biggest challenge was connecting the application to Supabase. Combining React with calls to a database was new to me, especially when learning the differences between fetching data for display and updating or deleting stored data. After implementing the data fetching for the ShowCreators page, it became easier to understand and implement the remaining CRUD operations.

## License

Copyright 2026 Alexa Bohanon

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
