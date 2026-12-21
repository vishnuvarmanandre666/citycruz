// Pincodes checked against the India Post lookup (api.postalpincode.in),
// except 500409 (airport), which that lookup did not return.
// Coordinates are approximate area centres, used only to sort cars by distance.

export const ZONES = ["Central", "Secunderabad", "West", "North", "East", "South", "Old City", "Outskirts"] as const;
export type Zone = (typeof ZONES)[number];

export type Area = { pin: string; name: string; localities: string; zone: Zone; lat: number; lng: number };

type Row = [string, string, string, Zone, number, number];

const rows: Row[] = [
  ["500001", "Abids", "GPO, Gandhi Bhavan, Moazzampura, Seetharampet", "Central", 17.389, 78.476],
  ["500002", "Moghalpura", "Hyderabad Jubilee, Charminar side", "Old City", 17.361, 78.479],
  ["500003", "Secunderabad", "MG Road, Kingsway", "Secunderabad", 17.441, 78.497],
  ["500004", "Khairatabad", "Lakdikapul, Anand Nagar, Bazarghat", "Central", 17.405, 78.462],
  ["500005", "Keshogiri", "Balapur, CRP Camp, Pahadi Shareef", "South", 17.318, 78.486],
  ["500006", "Karwan", "Kulsumpura, Mangalhat", "Old City", 17.374, 78.446],
  ["500007", "Tarnaka", "Osmania University, IICT, NGRI", "Secunderabad", 17.427, 78.538],
  ["500008", "Toli Chowki", "Golconda, Nanakramguda, Lunger House", "West", 17.398, 78.415],
  ["500009", "Manovikas Nagar", "Picket", "Secunderabad", 17.455, 78.501],
  ["500010", "Alwal", "Bolarum, Kowkoor", "North", 17.502, 78.509],
  ["500011", "Bowenpally", "Old and New Bowenpally", "Secunderabad", 17.471, 78.482],
  ["500012", "Begum Bazar", "Gowliguda, Osmania Hospital side", "Central", 17.376, 78.473],
  ["500013", "Amberpet", "Srinivasapuram", "Central", 17.391, 78.516],
  ["500014", "Hakimpet", "Hakimpet Air Force Station", "North", 17.552, 78.525],
  ["500015", "Trimulgherry", "EME and AOC Records", "Secunderabad", 17.473, 78.508],
  ["500016", "Begumpet", "Prakash Nagar", "Central", 17.444, 78.466],
  ["500017", "Lalaguda", "Lallapet", "Secunderabad", 17.436, 78.531],
  ["500018", "Sanath Nagar", "Moosapet, Erragadda, Fateh Nagar, Bharat Nagar", "West", 17.456, 78.437],
  ["500019", "Lingampally", "Serilingampally", "West", 17.492, 78.317],
  ["500020", "Musheerabad", "Ashok Nagar, Golconda Chowrastha", "Central", 17.418, 78.499],
  ["500022", "Secretariat", "Central Secretariat", "Central", 17.408, 78.471],
  ["500023", "Yakutpura", "Yakutpura", "Old City", 17.360, 78.492],
  ["500024", "Dabeerpura", "Darulshifa", "Old City", 17.368, 78.488],
  ["500025", "Padmarao Nagar", "Himmat Nagar, Rail Nilayam", "Secunderabad", 17.424, 78.508],
  ["500026", "West Marredpally", "Nehru Nagar", "Secunderabad", 17.449, 78.509],
  ["500027", "Kachiguda", "Barkatpura, Nimboliadda", "Central", 17.390, 78.498],
  ["500028", "Mehdipatnam", "Humayun Nagar, Murad Nagar", "Central", 17.394, 78.440],
  ["500029", "Himayatnagar", "Narayanguda, Gagan Mahal, Domalguda", "Central", 17.401, 78.488],
  ["500030", "Rajendranagar", "Kismatpur, Agricultural University", "South", 17.319, 78.403],
  ["500031", "Ibrahim Bagh", "Ibrahim Bagh Lines", "West", 17.385, 78.388],
  ["500032", "Gachibowli", "MANUU, Financial District side", "West", 17.440, 78.349],
  ["500033", "Jubilee Hills", "Road Nos. 1–92", "Central", 17.431, 78.409],
  ["500034", "Banjara Hills", "Road Nos. 1–14", "Central", 17.415, 78.435],
  ["500035", "Saroornagar", "Ramakrishnapuram, HUDA Complex", "East", 17.357, 78.533],
  ["500036", "Malakpet", "Old Malakpet, Osman Nagar", "Old City", 17.376, 78.499],
  ["500037", "Balanagar", "CIE Balanagar, Ranga Reddy Nagar", "North", 17.470, 78.447],
  ["500038", "SR Nagar", "Sanjeeva Reddy Nagar, Vengal Rao Nagar", "Central", 17.442, 78.442],
  ["500039", "Uppal", "Survey of India, Peerzadiguda side", "East", 17.406, 78.559],
  ["500040", "Moula Ali", "APHB Colony, Industrial Estate", "East", 17.450, 78.557],
  ["500041", "Raj Bhavan Road", "Raj Bhavan, Somajiguda side", "Central", 17.414, 78.461],
  ["500042", "HAL Colony", "HAL, Balanagar side", "North", 17.478, 78.431],
  ["500043", "Dundigal", "Bahadurpally, Bowrampet, Gagillapur", "North", 17.578, 78.418],
  ["500044", "Nallakunta", "Vidyanagar, New Nallakunta", "Central", 17.399, 78.508],
  ["500045", "Yousufguda", "AG Staff Quarters", "Central", 17.435, 78.427],
  ["500046", "Central University", "HCU Campus, Gopanpally side", "West", 17.457, 78.333],
  ["500047", "Malkajgiri", "Anandbagh", "North", 17.452, 78.535],
  ["500048", "Attapur", "Hyderguda", "South", 17.370, 78.431],
  ["500049", "Miyapur", "Mathrusri Nagar, Hafeezpet side", "West", 17.497, 78.358],
  ["500050", "Chandanagar", "Chandanagar", "West", 17.494, 78.329],
  ["500051", "HCL Colony", "Hindustan Cables, Cherlapally side", "East", 17.462, 78.573],
  ["500052", "Shivarampally", "Gaganpahad, Hassan Nagar", "South", 17.330, 78.437],
  ["500053", "Falaknuma", "Uppuguda", "Old City", 17.332, 78.474],
  ["500054", "HMT Township", "Chintal", "North", 17.507, 78.451],
  ["500055", "Jeedimetla", "Qutbullapur, Suraram, Gajularamaram", "North", 17.517, 78.446],
  ["500056", "Neredmet", "Ramakrishnapuram (Secunderabad)", "North", 17.479, 78.537],
  ["500057", "Vijay Nagar Colony", "Vijay Nagar Colony", "Central", 17.398, 78.454],
  ["500058", "Kanchanbagh", "Badangpet", "South", 17.333, 78.503],
  ["500059", "Saidabad", "Santosh Nagar", "Old City", 17.358, 78.509],
  ["500060", "Dilsukhnagar", "Chaitanyapuri, P&T Colony", "East", 17.369, 78.525],
  ["500061", "Sitafalmandi", "Sitafalmandi", "Secunderabad", 17.428, 78.518],
  ["500062", "ECIL", "AS Rao Nagar, Kushaiguda", "East", 17.475, 78.570],
  ["500063", "Adarsh Nagar", "New MLA Quarters, LIC Division", "Central", 17.406, 78.470],
  ["500064", "Bahadurpura", "Hussaini Alam, Kishan Bagh, Tadbun", "Old City", 17.356, 78.457],
  ["500065", "Shah Ali Banda", "Fateh Darwaza", "Old City", 17.352, 78.473],
  ["500066", "High Court", "Ghansi Bazar side", "Old City", 17.369, 78.473],
  ["500067", "Suchitra", "Suchitra Junction", "North", 17.501, 78.475],
  ["500068", "Bandlaguda (East)", "Mansoorabad, Nagole side", "East", 17.362, 78.566],
  ["500069", "RCI", "Research Centre Imarat", "South", 17.296, 78.507],
  ["500070", "Vanasthalipuram", "Sarada Nagar, Vaidehi Nagar", "East", 17.335, 78.564],
  ["500072", "Kukatpally", "Vivekananda Nagar Colony", "West", 17.485, 78.411],
  ["500073", "Srinagar Colony", "Srinagar Colony", "Central", 17.428, 78.437],
  ["500074", "LB Nagar", "Ranga Reddy District Courts", "East", 17.346, 78.552],
  ["500075", "Narsingi", "Kokapet, Gandipet, Manchirevula", "West", 17.388, 78.354],
  ["500076", "Nacharam", "Mallapur, Habsiguda side", "East", 17.430, 78.558],
  ["500077", "Katedan", "Katedan Industrial Estate", "South", 17.323, 78.440],
  ["500078", "Thumkunta", "BITS, Devaryamjal, CRPF", "Outskirts", 17.576, 78.560],
  ["500079", "Karmanghat", "Vaishali Nagar, Jillelguda", "East", 17.337, 78.533],
  ["500080", "Gandhi Nagar", "Kavadiguda side", "Central", 17.415, 78.492],
  ["500081", "Madhapur", "HITEC City, Cyberabad", "West", 17.448, 78.391],
  ["500082", "Somajiguda", "Punjagutta, IM Colony", "Central", 17.427, 78.454],
  ["500083", "Nagaram", "Nagaram, Keesara road", "Outskirts", 17.488, 78.605],
  ["500084", "Kondapur", "Kothaguda", "West", 17.470, 78.357],
  ["500085", "KPHB", "JNTU Kukatpally", "West", 17.494, 78.392],
  ["500086", "Don Bosco Nagar", "Don Bosco Nagar", "West", 17.391, 78.374],
  ["500087", "Jawahar Nagar", "JJ Nagar Colony", "North", 17.518, 78.562],
  ["500088", "Pratap Singaram", "Korremula, Rajiv Gruhakalpa", "Outskirts", 17.417, 78.640],
  ["500089", "Manikonda", "Puppalguda side", "West", 17.402, 78.386],
  ["500090", "Nizampet", "Bachupally, Pragathi Nagar", "West", 17.522, 78.385],
  ["500091", "Hydershahkote", "AP Police Academy", "South", 17.366, 78.392],
  ["500092", "Boduppal", "Boduppal", "East", 17.414, 78.578],
  ["500093", "Vikas Nagar", "Vikas Nagar", "East", 17.351, 78.528],
  ["500094", "Sainikpuri", "Sainikpuri", "North", 17.490, 78.550],
  ["500095", "Koti", "Putlibowli", "Central", 17.381, 78.486],
  ["500096", "Film Nagar", "Film Nagar, Jubilee Hills", "Central", 17.414, 78.411],
  ["500097", "Meerpet", "Gayatri Nagar", "South", 17.321, 78.521],
  ["500098", "Medipally", "Medipally", "East", 17.406, 78.597],
  ["500100", "Kompally", "Doolapally, Pochampally", "North", 17.541, 78.484],
  ["500101", "Shamirpet", "Aliabad, Turkapally", "Outskirts", 17.597, 78.573],
  ["500409", "Hyderabad Airport", "RGIA, Shamshabad", "Outskirts", 17.240, 78.429],
  ["501218", "Shamshabad", "Kotwalguda, Narkhoda", "Outskirts", 17.260, 78.397],
  ["501401", "Medchal", "Kandlakoya, Gowdavalli", "Outskirts", 17.629, 78.481],
  ["501510", "Adibatla", "Turkayamjal, Nadergul, Kongara Kalan", "Outskirts", 17.236, 78.546],
  ["502032", "Ramachandrapuram", "BHEL, Ameenpur, Tellapur", "Outskirts", 17.512, 78.301],
  ["502319", "Patancheru", "Kistareddypet, Sultanpur", "Outskirts", 17.533, 78.264],
  ["502324", "ICRISAT", "ICRISAT Campus", "Outskirts", 17.511, 78.274],
  ["502325", "IDA Bollaram", "Bollaram Industrial Area", "Outskirts", 17.543, 78.347],
];

export const AREAS: Area[] = rows.map(([pin, name, localities, zone, lat, lng]) => ({ pin, name, localities, zone, lat, lng }));

export const findArea = (pin: string) => AREAS.find((a) => a.pin === pin);

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
    Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export function nearestArea(point: { lat: number; lng: number }) {
  let best = AREAS[0];
  let km = Infinity;
  for (const a of AREAS) {
    const d = distanceKm(point, a);
    if (d < km) [best, km] = [a, d];
  }
  return { area: best, km };
}

export function searchAreas(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return AREAS;
  return AREAS.filter((a) => `${a.pin} ${a.name} ${a.localities} ${a.zone}`.toLowerCase().includes(q));
}
