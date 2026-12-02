function normalizeAPOD(rawApod) {
  const formatApod = {
    id: rawApod?.post_id ? `${rawApod.post_id}-APOD` : "missing-id-APOD", 
    title: rawApod.title ?? "untitled",
    description: rawApod.alt ?? "Unavailable",
    date: rawApod.date,
    imageUrl: rawApod.hdurl ?? "",
    source: "APOD"
  }
  return [formatApod];
}

function normalizeNASA(rawNasa) {

  function formatNasa(rawItem) {
    const formatItem = {
      id: rawItem.data?.[0]?.nasa_id ? `${rawItem.data[0].nasa_id}-NASA` : "missing-id-NASA", 
      title: rawItem.data?.[0]?.title ?? "untitled",
      description: rawItem.data?.[0]?.description ?? "Unavailable",
      date: new Date(rawItem.data?.[0]?.date_created).toLocaleDateString("en-US"),
      // the api respond tipically includes several images, on this line I go over at least 3 options
      // in order to have a better chance to always render an image every time
      imageUrl: rawItem.links?.[0]?.href ?? rawItem.links?.[1]?.href ?? rawItem.links?.[2]?.href ?? "",
      source: "NASA"
    }
    return formatItem;
  }

  const nasaArray = rawNasa?.collection?.items || [];
  // I filter the elements that only reply with media type image, then I mapped each element witht he callback function
  // formatNasa to return a formatted element on each item for easier rendering later as all will share the exact properties.
  if (Array.isArray(nasaArray) && nasaArray.length > 0)
  {
    return nasaArray.filter((element) => element.data?.[0]?.media_type == "image").map((element) => formatNasa(element));
  }
  else 
  {
    return []
  }

}

export async function getData(apiUrl) {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      console.error("API Error status:", response.status);
      throw new Error(`Error fetching image (HTTP: ${response.status})`);
    }
    else {
      const data = await response.json();
      if (apiUrl.includes("https://images-api.nasa.gov")) {
        return normalizeNASA(data);
      }
      else {
        // API responds with an array even if it's just one item being return
        // normalizeAPOD expects the item itself unwrapped, not the array
        // that's why i passed data[0]
        return normalizeAPOD(data[0]);
      }
        
    }
  }

  catch (error) {
    throw error;
  }
};

