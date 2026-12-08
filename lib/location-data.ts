export const stateDirectory = [
  {slug:'tamil-nadu', name:'Tamil Nadu', description:'Local, intercity and long-distance relocation services from Madurai across Tamil Nadu.', cities:['Madurai','Chennai','Coimbatore','Tiruchirappalli','Tirunelveli','Dindigul','Theni','Sivakasi','Virudhunagar','Thoothukudi','Tenkasi','Nagercoil','Kanyakumari','Salem','Erode','Tiruppur','Karur','Thanjavur','Pudukkottai','Rameswaram','Ramanathapuram','Sivagangai','Karaikudi','Vellore','Hosur','Kanchipuram','Chengalpattu','Tiruvallur','Ranipet','Krishnagiri','Dharmapuri','Tiruvannamalai','Kumbakonam','Mayiladuthurai','Nagapattinam','Thiruvarur','Cuddalore','Villupuram','Kallakurichi','Namakkal','Ariyalur','Perambalur','Udhagamandalam']},
  {slug:'karnataka', name:'Karnataka', description:'Interstate moving support from Madurai to Karnataka cities.', cities:['Bengaluru','Mysuru','Mangaluru','Hubballi','Dharwad','Belagavi','Tumakuru','Shivamogga','Udupi','Hassan','Ballari','Davangere','Kolar','Kalaburagi']},
  {slug:'kerala', name:'Kerala', description:'Moving routes from Madurai to key Kerala destinations.', cities:['Kochi','Thiruvananthapuram','Palakkad','Kozhikode','Thrissur','Kollam','Kannur','Kottayam','Alappuzha','Malappuram','Kasaragod','Pathanamthitta','Idukki','Wayanad','Ernakulam']},
  {slug:'telangana', name:'Telangana', description:'Interstate relocation planning from Madurai to Telangana.', cities:['Hyderabad','Warangal','Karimnagar','Nizamabad','Khammam','Secunderabad','Ramagundam','Nalgonda','Mahabubnagar']},
  {slug:'andhra-pradesh', name:'Andhra Pradesh', description:'Moving enquiries from Madurai to major Andhra Pradesh cities.', cities:['Visakhapatnam','Vijayawada','Tirupati','Guntur','Nellore','Kakinada','Rajamahendravaram','Kurnool','Anantapur','Kadapa']},
  {slug:'maharashtra', name:'Maharashtra', description:'Long-distance household and office moving support from Madurai.', cities:['Mumbai','Pune','Nagpur','Nashik','Thane','Aurangabad','Navi Mumbai','Kolhapur','Solapur','Amravati']},
  {slug:'delhi-ncr', name:'Delhi NCR', description:'Interstate moving services from Madurai to the Delhi NCR region.', cities:['Delhi','Gurugram','Noida','Ghaziabad','Faridabad','Greater Noida','Sonipat','Meerut']},
  {slug:'puducherry', name:'Puducherry', description:'Relocation routes from Madurai to Puducherry and nearby areas.', cities:['Puducherry','Karaikal','Yanam','Mahe','Oulgaret']},
] as const;

export const routeSlugs: Record<string,string> = {
  Madurai:'madurai', Chennai:'chennai', Coimbatore:'coimbatore', Tiruchirappalli:'trichy', Tirunelveli:'tirunelveli', Dindigul:'dindigul', Theni:'theni', Sivakasi:'sivakasi', Virudhunagar:'virudhunagar', Thoothukudi:'thoothukudi', Tenkasi:'tenkasi', Nagercoil:'nagercoil', Salem:'salem', Erode:'erode', Tiruppur:'tiruppur', Karur:'karur', Thanjavur:'thanjavur', Pudukkottai:'pudukkottai', Rameswaram:'rameswaram', Ramanathapuram:'ramanathapuram', Vellore:'vellore', Hosur:'hosur', Bengaluru:'bangalore', Hyderabad:'hyderabad', Mumbai:'mumbai', Pune:'pune', Delhi:'delhi'
};

export const cityAreas: Record<string, string[]> = {
  Madurai:["Anna Nagar", "KK Nagar", "Kochadai", "Kalavasal", "Arappalayam", "Mattuthavani", "Othakadai", "Tallakulam", "Thiruparankundram", "Avaniyapuram", "Thirunagar", "Villapuram", "Simmakkal", "Goripalayam", "Sellur", "Bibikulam", "Koodal Nagar", "K. Pudur", "Iyer Bungalow", "Vilangudi", "Jaihindpuram", "Andalpuram", "Bypass Road", "Ellis Nagar", "Madakulam", "Ponmeni", "Alagappan Nagar", "Samayanallur", "Melur", "Usilampatti", "Thirumangalam", "Alanganallur"],
  Tirunelveli:["Palayamkottai", "Vannarpettai", "Melapalayam", "Pettai", "KTC Nagar", "NGO Colony", "Maharaja Nagar", "Perumalpuram", "Thachanallur", "Kokkirakulam", "Samathanapuram", "Tirunelveli Town", "Sankar Nagar", "Krishnapuram", "Reddiyarpatti"],
  Chennai:["Anna Nagar", "Adyar", "Ambattur", "Avadi", "Chromepet", "Guindy", "Madipakkam", "Medavakkam", "Porur", "Tambaram", "Thoraipakkam", "Velachery"],
  Coimbatore:["Gandhipuram", "RS Puram", "Saibaba Colony", "Peelamedu", "Singanallur", "Saravanampatti", "Vadavalli", "Ganapathy", "Podanur", "Kuniyamuthur"],
  Tiruchirappalli:["Cantonment", "Srirangam", "Thillai Nagar", "Woraiyur", "KK Nagar", "Bheema Nagar", "K.K. Nagar", "Tennur", "Edamalaipatti Pudur", "Kattur"],
  Bengaluru:["Whitefield", "Electronic City", "Koramangala", "HSR Layout", "Marathahalli", "Indiranagar", "Jayanagar", "Yelahanka", "Hebbal", "Banashankari"],
  Kochi:["Kakkanad", "Edappally", "Kaloor", "Vyttila", "Palarivattom", "Kadavanthra", "Fort Kochi", "Aluva", "Tripunithura", "Marine Drive"],
  Hyderabad:["Madhapur", "Gachibowli", "Kondapur", "Hitech City", "Kukatpally", "Miyapur", "Begumpet", "Secunderabad", "Manikonda", "Banjara Hills"],
  Mumbai:["Andheri", "Bandra", "Borivali", "Chembur", "Dadar", "Ghatkopar", "Mulund", "Powai", "Thane", "Vashi"],
  Pune:["Baner", "Hinjawadi", "Kharadi", "Wakad", "Viman Nagar", "Hadapsar", "Kothrud", "Magarpatta", "Pimpri", "Shivajinagar"],
  Delhi:["Dwarka", "Rohini", "Saket", "Mayur Vihar", "Lajpat Nagar", "Vasant Kunj", "Janakpuri", "Karol Bagh", "Pitampura", "Uttam Nagar"],
};

export function toLocationSlug(value:string) { return value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
