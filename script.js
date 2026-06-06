const originInput = document.getElementById("originInput");
const destinationInput = document.getElementById("destinationInput");
const calculateButton = document.getElementById("calculateButton");
const resultSection = document.getElementById("result");
const distanceText = document.getElementById("distanceText");
const mapLink = document.getElementById("mapLink");
const errorBox = document.getElementById("error");

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

calculateButton.addEventListener("click", async () => {
  clearMessage();

  const origin = originInput.value.trim();
  const destination = destinationInput.value.trim();

  if (!origin || !destination) {
    showError("출발지와 도착지를 모두 입력해주세요.");
    return;
  }

  calculateButton.disabled = true;
  calculateButton.textContent = "조회 중...";

  try {
    const [originPlace, destinationPlace] = await Promise.all([
      geocodePlace(origin),
      geocodePlace(destination),
    ]);

    if (!originPlace) {
      showError(`출발지 "${origin}"을(를) 찾을 수 없습니다.`);
      return;
    }

    if (!destinationPlace) {
      showError(`도착지 "${destination}"을(를) 찾을 수 없습니다.`);
      return;
    }

    const distanceKm = calculateDistance(
      parseFloat(originPlace.lat),
      parseFloat(originPlace.lon),
      parseFloat(destinationPlace.lat),
      parseFloat(destinationPlace.lon)
    );

    distanceText.textContent = `총 거리: ${distanceKm.toFixed(2)} km`;
    mapLink.href = buildOSMDirectionsLink(originPlace, destinationPlace);
    mapLink.textContent = "지도에서 보기";
    resultSection.hidden = false;
  } catch (error) {
    showError("검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    console.error(error);
  } finally {
    calculateButton.disabled = false;
    calculateButton.textContent = "거리 측정";
  }
});

async function geocodePlace(query) {
  const params = new URLSearchParams({
    format: "json",
    q: query,
    limit: "1",
  });

  const response = await fetch(`${NOMINATIM_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Nominatim API 요청 실패");
  }

  const results = await response.json();
  return results[0] || null;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function buildOSMDirectionsLink(originPlace, destinationPlace) {
  const from = `${originPlace.lat},${originPlace.lon}`;
  const to = `${destinationPlace.lat},${destinationPlace.lon}`;
  return `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${encodeURIComponent(from)}%3B${encodeURIComponent(to)}`;
}

function showError(message) {
  errorBox.textContent = message;
  errorBox.hidden = false;
  resultSection.hidden = true;
}

function clearMessage() {
  errorBox.hidden = true;
  errorBox.textContent = "";
  resultSection.hidden = true;
}
