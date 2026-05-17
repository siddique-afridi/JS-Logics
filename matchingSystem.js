
/** 3. A university wants to build a small system that helps match lost item
reports with found item reports.The system should intelligently suggest possible matches based on:
item description similarity
color similarity
location relevance
time relevance
Design logic that:
Finds possible matches between lost and found items
Gives each match a confidence score out of 100
*/
let lostItems = [
  {
    id: 1,
    item: "black wallet",
    location: "cafeteria",
    time: "2026-05-10 01:00 PM",
  },
  {
    id: 2,
    item: "silver iphone",
    location: "library",
    time: "2026-05-10 03:00 PM",
  },
];
let foundItems = [
  {
    id: 101,
    item: "dark black leather wallet",
    location: "main hall",
    time: "2026-05-10 02:00 PM",
  },
  {
    id: 102,
    item: "iphone 13 silver color",
    location: "library",
    time: "2026-05-10 03:20 PM",
  },
];
const colors = [
  "black",
  "white",
  "silver",
  "red",
  "blue",
  "green",
  "yellow",
];
const mainItems = [
  "wallet",
  "iphone",
  "phone",
  "laptop",
  "bag",
  "watch",
];
function getWords(text) {
  return text.toLowerCase().split(" ");
}
function extractColor(text) {
  const words = getWords(text);

  for (let word of words) {
    if (colors.includes(word)) {
      return word;
    }
  }

  return null;
}
function extractMainItem(text) {
  const words = getWords(text);

  for (let word of words) {
    if (mainItems.includes(word)) {
      return word;
    }
  }

  return null;
}
function compareDescription(lostText, foundText) {
  let score = 0;

  const lostWords = getWords(lostText);
  const foundWords = getWords(foundText);

  const lostMain = extractMainItem(lostText);
  const foundMain = extractMainItem(foundText);

  if (lostMain && foundMain && lostMain === foundMain) {
    score += 35;
  }


  for (let word of lostWords) {
    if (foundWords.includes(word) &&
      word !== lostMain) {
      score += 5;
    }
  }

  return Math.min(score, 50);
}
function compareColor(lostText, foundText) {
  const lostColor = extractColor(lostText);
  const foundColor = extractColor(foundText);

  if (lostColor && foundColor && lostColor === foundColor) {
    return 20;
  }

  return 0;
}
function compareLocation(lostLocation, foundLocation) {
  if (lostLocation.toLowerCase() ===
    foundLocation.toLowerCase()) {
    return 15;
  }

  return 5;
}
function compareTime(lostTime, foundTime) {
  const lost = new Date(lostTime);
  const found = new Date(foundTime);

  const diffMs = Math.abs(found - lost);

  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffHours <= 1) {
    return 15;
  }

  if (diffHours <= 3) {
    return 10;
  }

  if (diffHours <= 24) {
    return 5;
  }

  return 0;
}
function findMatches(lostItems, foundItems) {
  const matches = [];

  for (let lostItem of lostItems) {
    for (let foundItem of foundItems) {

      const descriptionScore = compareDescription(
        lostItem.item,
        foundItem.item
      );

      const colorScore = compareColor(
        lostItem.item,
        foundItem.item
      );

      const locationScore = compareLocation(
        lostItem.location,
        foundItem.location
      );

      const timeScore = compareTime(
        lostItem.time,
        foundItem.time
      );

      const confidence = descriptionScore +
        colorScore +
        locationScore +
        timeScore;

      matches.push({
        lostItemId: lostItem.id,
        foundItemId: foundItem.id,
        lostItem: lostItem.item,
        foundItem: foundItem.item,
        confidenceScore: confidence + "/100",
      });
    }
  }

  return matches;
}
const result = findMatches(lostItems, foundItems);
console.log(result);
