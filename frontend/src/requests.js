const apiBase = "http://localhost:5000/";

export const health = async () => {
  const endpoint = "health";
  const response = await fetch(apiBase + endpoint);
  const data = await response.json();
  alert("status: " + data.status);
  return data;
};

export const fetchMatchingSongs = async (query, topK = null) => {
  const endpoint = "songs";
  let paramsObj = { query };
  if (topK) {
    paramsObj[topK] = topK;
  }
  const params = new URLSearchParams(paramsObj);
  const response = await fetch(`${apiBase + endpoint}?${params}`);
  const data = await response.json();
  return data;
};
