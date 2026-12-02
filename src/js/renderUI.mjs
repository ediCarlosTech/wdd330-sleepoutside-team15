import { getData } from "./apiServices.mjs";
const nasaApiEndpoints = {
    // Enter the nasa id after each to get the object's desire data
    search: "/search",
    assetById: "/asset/",
    metadata: "/medata/",
    captions: "/captions/",
    // "/album/{album_name}"
    album: "/album/",
}
// 
const numberOfAPODItems = "1";
let searchRequest = "Apollo";
const apodAPIurl = `https://science.nasa.gov/wp-json/wp/v2/apod-basic?page=1&per_page=1`;
const nasaAPIurl = `https://images-api.nasa.gov${nasaApiEndpoints.search}?q=${searchRequest}`;

// const getdata = await fetch(apodAPIurl);
// console.log(await getdata.json());
console.log(await getData(apodAPIurl))