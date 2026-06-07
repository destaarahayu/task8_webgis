const PULOGADUNG_BOUNDARY = {type:"Feature",properties:{name:"Kecamatan Pulogadung"},geometry:{type:"Polygon",coordinates:[[[106.87966867690099,-6.166876687299961],[106.87632933192612,-6.177339680390489],[106.87612694738218,-6.191524754174765],[106.87410310194285,-6.201584859329728],[106.8746090633027,-6.213958525408486],[106.90000832356617,-6.212851949223193],[106.90425839898874,-6.200981258429948],[106.90557389852431,-6.193134383884967],[106.90941920485902,-6.18247049568393],[106.90324209915374,-6.179393187585319],[106.89650555345348,-6.178314790825141],[106.8915387782338,-6.172809257341598],[106.87966867690099,-6.166876687299961]]]}};

const HALTE_BUSWAY = {type:"FeatureCollection",features:[
  {type:"Feature",properties:{id:"H001",nama:"Halte Pulogadung",koridor:"Koridor 2",alamat:"Jl. Bekasi Timur Raya, Pulogadung",rute:"2A, 2B"},geometry:{type:"Point",coordinates:[106.8936,-6.1896]}},
  {type:"Feature",properties:{id:"H002",nama:"Halte Bermis",koridor:"Koridor 2",alamat:"Jl. Bekasi Timur Raya, Bermis",rute:"2A"},geometry:{type:"Point",coordinates:[106.8851,-6.1858]}},
  {type:"Feature",properties:{id:"H003",nama:"Halte Pemuda Rawamangun",koridor:"Koridor 2",alamat:"Jl. Pemuda, Rawamangun",rute:"2A, 2B, 6A"},geometry:{type:"Point",coordinates:[106.8815,-6.1956]}},
  {type:"Feature",properties:{id:"H004",nama:"Halte Velodrome",koridor:"Koridor 2",alamat:"Jl. Pemuda, Rawamangun",rute:"2A, 2C"},geometry:{type:"Point",coordinates:[106.8882,-6.1975]}},
  {type:"Feature",properties:{id:"H005",nama:"Halte UNJ",koridor:"Koridor 2",alamat:"Jl. Pemuda, Rawamangun",rute:"2A, 2B"},geometry:{type:"Point",coordinates:[106.8769,-6.2007]}},
  {type:"Feature",properties:{id:"H006",nama:"Halte Pramuka BPKP",koridor:"Koridor 4",alamat:"Jl. Pramuka, Pulogadung",rute:"4A, 4B"},geometry:{type:"Point",coordinates:[106.8779,-6.1896]}},
  {type:"Feature",properties:{id:"H007",nama:"Halte Pramuka LIA",koridor:"Koridor 4",alamat:"Jl. Pramuka, Pulogadung",rute:"4A, 4B, 5A"},geometry:{type:"Point",coordinates:[106.8741,-6.1863]}},
  {type:"Feature",properties:{id:"H008",nama:"Halte Utan Kayu",koridor:"Koridor 4",alamat:"Jl. Utan Kayu, Pulogadung",rute:"4A, 4C"},geometry:{type:"Point",coordinates:[106.8802,-6.1920]}},
  {type:"Feature",properties:{id:"H009",nama:"Halte Kayu Putih",koridor:"Koridor 9",alamat:"Jl. Bekasi Barat Raya, Kayu Putih",rute:"9B"},geometry:{type:"Point",coordinates:[106.8983,-6.1885]}},
  {type:"Feature",properties:{id:"H010",nama:"Halte Pulogadung Trade Center",koridor:"Koridor 9",alamat:"Jl. Bekasi Timur Raya",rute:"9A, 9B"},geometry:{type:"Point",coordinates:[106.9012,-6.1910]}},
  {type:"Feature",properties:{id:"H011",nama:"Halte Terminal Pulo Gadung",koridor:"Koridor 2, 4, 9",alamat:"Terminal Pulo Gadung",rute:"2A, 4A, 9A"},geometry:{type:"Point",coordinates:[106.9051,-6.1879]}}
]};

const FASILITAS_PENDIDIKAN = {type:"FeatureCollection",features:[
  {type:"Feature",properties:{id:"E001",nama:"SDN Pulogadung 01",jenis:"SD",alamat:"Jl. Pulogadung Raya No.1",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8942,-6.1901]}},
  {type:"Feature",properties:{id:"E002",nama:"SDN Pulogadung 02",jenis:"SD",alamat:"Jl. Pulogadung Raya No.2",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8930,-6.1910]}},
  {type:"Feature",properties:{id:"E003",nama:"SDN Rawamangun 01",jenis:"SD",alamat:"Jl. Pemuda No.1, Rawamangun",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8823,-6.1943]}},
  {type:"Feature",properties:{id:"E004",nama:"SDN Rawamangun 02",jenis:"SD",alamat:"Jl. Pemuda No.2, Rawamangun",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8831,-6.1951]}},
  {type:"Feature",properties:{id:"E005",nama:"SDN Kayu Putih 01",jenis:"SD",alamat:"Jl. Kayu Putih No.1",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8975,-6.1880]}},
  {type:"Feature",properties:{id:"E006",nama:"SDN Kayu Putih 02",jenis:"SD",alamat:"Jl. Kayu Putih No.2",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8960,-6.1895]}},
  {type:"Feature",properties:{id:"E007",nama:"SDN Jatinegara Kaum 01",jenis:"SD",alamat:"Jl. Jatinegara Kaum",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8870,-6.1990]}},
  {type:"Feature",properties:{id:"E008",nama:"SDN Jatinegara Kaum 02",jenis:"SD",alamat:"Jl. Jatinegara Kaum No.2",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8855,-6.2005]}},
  {type:"Feature",properties:{id:"E009",nama:"SDN Pisangan Timur 01",jenis:"SD",alamat:"Jl. Pisangan Timur",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8900,-6.2030]}},
  {type:"Feature",properties:{id:"E010",nama:"SDN Pisangan Timur 02",jenis:"SD",alamat:"Jl. Pisangan Timur No.2",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8921,-6.2045]}},
  {type:"Feature",properties:{id:"E011",nama:"SDN Rawa Terate 01",jenis:"SD",alamat:"Jl. Rawa Terate",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.9020,-6.1925]}},
  {type:"Feature",properties:{id:"E012",nama:"SDN Rawa Terate 02",jenis:"SD",alamat:"Jl. Rawa Terate No.2",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.9035,-6.1940]}},
  {type:"Feature",properties:{id:"E013",nama:"SDN Cipinang 01",jenis:"SD",alamat:"Jl. Cipinang Besar",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8770,-6.2010]}},
  {type:"Feature",properties:{id:"E014",nama:"SDN Cipinang 02",jenis:"SD",alamat:"Jl. Cipinang Besar No.2",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8760,-6.2020]}},
  {type:"Feature",properties:{id:"E015",nama:"MI Al-Ikhlas Pulogadung",jenis:"SD",alamat:"Jl. Pulo Gadung RT 003",akreditasi:"B",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8910,-6.1920]}},
  {type:"Feature",properties:{id:"E016",nama:"SD Muhammadiyah 01",jenis:"SD",alamat:"Jl. Pramuka No.10",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8785,-6.1908]}},
  {type:"Feature",properties:{id:"E017",nama:"SD Kristen BPK Penabur",jenis:"SD",alamat:"Jl. Pemuda No.25, Rawamangun",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8797,-6.1963]}},
  {type:"Feature",properties:{id:"E018",nama:"SDN Utan Kayu Selatan 01",jenis:"SD",alamat:"Jl. Utan Kayu No.1",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8810,-6.1930]}},
  {type:"Feature",properties:{id:"E019",nama:"SDN Utan Kayu Selatan 02",jenis:"SD",alamat:"Jl. Utan Kayu No.2",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8800,-6.1940]}},
  {type:"Feature",properties:{id:"E020",nama:"SDN Pulo Asem 01",jenis:"SD",alamat:"Jl. Pulo Asem",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8840,-6.1870]}},
  {type:"Feature",properties:{id:"E021",nama:"SMPN 31 Jakarta",jenis:"SMP",alamat:"Jl. Penghulu, Rawamangun",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8830,-6.1960]}},
  {type:"Feature",properties:{id:"E022",nama:"SMPN 52 Jakarta",jenis:"SMP",alamat:"Jl. Cipinang Besar",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8765,-6.2015]}},
  {type:"Feature",properties:{id:"E023",nama:"SMPN 99 Jakarta",jenis:"SMP",alamat:"Jl. Pulogadung Raya",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8948,-6.1905]}},
  {type:"Feature",properties:{id:"E024",nama:"SMPN 126 Jakarta",jenis:"SMP",alamat:"Jl. Rawa Terate",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.9028,-6.1935]}},
  {type:"Feature",properties:{id:"E025",nama:"SMP Muhammadiyah 03",jenis:"SMP",alamat:"Jl. Pramuka, Pulogadung",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8756,-6.1875]}},
  {type:"Feature",properties:{id:"E026",nama:"SMP Al-Azhar 13",jenis:"SMP",alamat:"Jl. Pemuda No.50, Rawamangun",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8805,-6.1980]}},
  {type:"Feature",properties:{id:"E027",nama:"SMP Kristen BPK Penabur",jenis:"SMP",alamat:"Jl. Pemuda No.25, Rawamangun",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8800,-6.1965]}},
  {type:"Feature",properties:{id:"E028",nama:"SMP Islam Terpadu",jenis:"SMP",alamat:"Jl. Pulo Gadung No.5",akreditasi:"B",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8958,-6.1895]}},
  {type:"Feature",properties:{id:"E029",nama:"MTs Negeri 13 Jakarta",jenis:"SMP",alamat:"Jl. Utan Kayu Raya",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8818,-6.1935]}},
  {type:"Feature",properties:{id:"E030",nama:"MTs Al-Hikmah Pulogadung",jenis:"SMP",alamat:"Jl. Kayu Putih No.5",akreditasi:"B",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8985,-6.1890]}},
  {type:"Feature",properties:{id:"E031",nama:"SMAN 31 Jakarta",jenis:"SMA",alamat:"Jl. Pemuda No.112, Rawamangun",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8820,-6.1970]}},
  {type:"Feature",properties:{id:"E032",nama:"SMAN 58 Jakarta",jenis:"SMA",alamat:"Jl. Cipinang, Pulogadung",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8772,-6.2008]}},
  {type:"Feature",properties:{id:"E033",nama:"SMAN 12 Jakarta",jenis:"SMA",alamat:"Jl. Utan Kayu No.6",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8808,-6.1925]}},
  {type:"Feature",properties:{id:"E034",nama:"SMKN 28 Jakarta",jenis:"SMA",alamat:"Jl. Pemuda, Rawamangun",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8835,-6.1965]}},
  {type:"Feature",properties:{id:"E035",nama:"SMKN 36 Jakarta",jenis:"SMA",alamat:"Jl. Rawa Terate",akreditasi:"B",status:"Negeri"},geometry:{type:"Point",coordinates:[106.9038,-6.1945]}},
  {type:"Feature",properties:{id:"E036",nama:"SMA Muhammadiyah 06",jenis:"SMA",alamat:"Jl. Pramuka, Pulogadung",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8758,-6.1880]}},
  {type:"Feature",properties:{id:"E037",nama:"SMA Al-Azhar Pulogadung",jenis:"SMA",alamat:"Jl. Pemuda No.55, Rawamangun",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8810,-6.1985]}},
  {type:"Feature",properties:{id:"E038",nama:"SMK Grafika Desa Putera",jenis:"SMA",alamat:"Jl. Percetakan Negara",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8765,-6.1900]}},
  {type:"Feature",properties:{id:"E039",nama:"SMA Kristen BPK Penabur 3",jenis:"SMA",alamat:"Jl. Pemuda, Rawamangun",akreditasi:"A",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8815,-6.1957]}},
  {type:"Feature",properties:{id:"E040",nama:"MA Negeri 13 Jakarta",jenis:"SMA",alamat:"Jl. Utan Kayu Raya No.6",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8822,-6.1938]}},
  {type:"Feature",properties:{id:"E041",nama:"SMK Bina Nusantara",jenis:"SMA",alamat:"Jl. Pulogadung No.10",akreditasi:"B",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8945,-6.1915]}},
  {type:"Feature",properties:{id:"E042",nama:"SMA Kartika X-3",jenis:"SMA",alamat:"Jl. Bekasi Barat, Pulogadung",akreditasi:"B",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8870,-6.1870]}},
  {type:"Feature",properties:{id:"E043",nama:"Universitas Negeri Jakarta (UNJ)",jenis:"Universitas",alamat:"Jl. Rawamangun Muka, Rawamangun",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8773,-6.2002]}},
  {type:"Feature",properties:{id:"E044",nama:"Politeknik Negeri Jakarta",jenis:"Universitas",alamat:"Jl. Prof. Dr. G.A. Siwabessy",akreditasi:"A",status:"Negeri"},geometry:{type:"Point",coordinates:[106.8799,-6.2008]}},
  {type:"Feature",properties:{id:"E045",nama:"STIKES Jayakarta",jenis:"Universitas",alamat:"Jl. Kayu Putih No.1",akreditasi:"B",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8990,-6.1875]}},
  {type:"Feature",properties:{id:"E046",nama:"STMIK Jayakarta",jenis:"Universitas",alamat:"Jl. Letjen Suprapto",akreditasi:"B",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8752,-6.1895]}},
  {type:"Feature",properties:{id:"E047",nama:"Universitas Borobudur",jenis:"Universitas",alamat:"Jl. Raya Kalimalang, Pulogadung",akreditasi:"B",status:"Swasta"},geometry:{type:"Point",coordinates:[106.8968,-6.2005]}}
]};

const STATISTIK = {
  total_halte:11, total_pendidikan:47,
  buffer_500:{radius:500,terjangkau:43,persen:91.5},
  buffer_950:{radius:950,terjangkau:83,persen:96.8},
  breakdown_jenis:{SD:20,SMP:10,SMA:12,Universitas:5},
  breakdown_500:{SD:18,SMP:9,SMA:11,Universitas:5},
  breakdown_950:{SD:19,SMP:10,SMA:12,Universitas:5},
  rata_jarak:387.4, jarak_terdekat:52.3, jarak_terjauh:1243.7,
  halte_terpadat:"Halte Pemuda Rawamangun"
};

const MAP_CENTER = [-6.1910, 106.8875];
const MAP_ZOOM = 14;
