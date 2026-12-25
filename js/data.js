// All names, places, companies and copy here are written for LifeByte. Brands are fictional.
const w = s => s.split(' ');
export const NAMES = {
  anglo: { m: w('Oliver Jack Theo Henry Caleb Miles Owen Felix Rory Desmond Wesley Grant Elliot Jonah'), f: w('Clara Ruby Hazel Nora Ivy Paige Tessa Maeve Lydia Audrey June Beth Willa Georgia'), l: w('Barlow Finch Holloway Pike Marsh Winslow Thorne Bexley Crane Ashby Doyle Mercer Hatch Lowell Sutter Quill') },
  spanish: { m: w('Mateo Diego Rafael Andrés Javier Tomás Emilio Hugo Iván Ramiro'), f: w('Lucía Camila Elena Marisol Inés Paloma Ximena Carmen Rosario Abril'), l: w('Vega Navarro Salinas Ortega Fuentes Rivas Cordero Montoya Aguilar Prieto Solís') },
  french: { m: w('Luc Étienne Bastien Rémi Gaspard Olivier Théo Marcel Jules Antoine'), f: w('Amélie Margaux Colette Sylvie Élise Manon Odette Camille Inès Juliette'), l: w('Moreau Lefèvre Girard Rousseau Chevalier Fontaine Marchand Blanchet Dufour Perrin') },
  german: { m: w('Lukas Jonas Matthias Emil Klaus Anton Moritz Stefan Karl Felix'), f: w('Greta Lena Annika Heidi Klara Frieda Marlene Johanna Ute Mila'), l: w('Vogel Becker Krause Lindner Hartmann Seidel Brandt Winkler Baumann Roth') },
  nordic: { m: w('Lars Erik Soren Nils Aksel Magnus Bjorn Oskar Henrik Leif'), f: w('Astrid Freja Ingrid Sigrid Linnea Maja Elsa Solveig Karin Tuva'), l: w('Lindqvist Dahl Berg Halvorsen Nygaard Strand Ekström Holm Sandberg Bakke') },
  italian: { m: w('Marco Luca Matteo Paolo Dario Enzo Fabio Nico Renzo Salvo'), f: w('Giulia Chiara Bianca Francesca Alessia Serena Livia Noemi Rosa Viola'), l: w('Conti Ricci Moretti Galli Ferrara Bellini Marchetti Lombardi Santoro Greco') },
  slavic: { m: w('Mikhail Pavel Tomasz Jakub Viktor Andrei Marek Stanislav Lev Oleg'), f: w('Zofia Katya Irina Hanna Milena Oksana Danuta Vera Ludmila Nadia'), l: w('Novak Zielinski Petrenko Volkov Kovalenko Sokol Wójcik Marek Dvorak Orlov') },
  indian: { m: w('Arjun Rohan Vikram Dev Aarav Kabir Nikhil Sanjay Ishaan Manish'), f: w('Ananya Priya Meera Kavya Diya Nisha Lakshmi Riya Sunita Tara'), l: w('Iyer Mehta Kapoor Reddy Chowdhury Nair Desai Bhatt Malhotra Joshi') },
  japanese: { m: w('Haruto Ren Kenji Daiki Souta Takumi Hiroshi Yuto Naoki Isamu'), f: w('Yui Sakura Aiko Hana Mei Naomi Rin Emi Keiko Chiyo'), l: w('Tanaka Mori Fujita Kobayashi Hayashi Ueda Nakamura Ishii Okada Shimizu') },
  chinese: { m: w('Wei Jun Hao Ming Lei Tao Bo Zhen Kai Feng'), f: w('Mei Lan Xiu Jing Yan Ying Li Fang Hua Ning'), l: w('Chen Liu Zhao Huang Lin Wu Xu Sun Gao Luo') },
  korean: { m: w('Minjun Jiho Hyun Seojun Dohyun Taeyang Joon Sungmin'), f: w('Seoyeon Jiwoo Minseo Hana Yuna Eunji Soojin Haeun'), l: w('Kim Park Choi Jung Kang Yoon Lim Han') },
  arabic: { m: w('Omar Karim Tariq Yusuf Hassan Samir Nabil Faisal Idris Rami'), f: w('Layla Amina Noor Yasmin Salma Rania Huda Zaynab Dalia Mariam'), l: w('Haddad Mansour Nasser Khalil Farouk Saleh Aziz Darwish Najjar Bitar') },
  african: { m: w('Kwame Chidi Tunde Sipho Jabari Emeka Kofi Thabo Baraka Amadi'), f: w('Amara Zola Adaeze Nia Thandi Wanjiru Abena Imani Folake Lindiwe'), l: w('Okafor Mensah Adeyemi Dlamini Kamau Nkosi Balogun Owusu Mwangi Diallo') },
  luso: { m: w('João Tiago Bruno Caio Davi Rui Otávio Leandro Nuno Vitor'), f: w('Beatriz Larissa Marina Júlia Sofia Helena Catarina Luana Teresa Isadora'), l: w('Silva Carvalho Almeida Teixeira Barbosa Nogueira Pacheco Lopes Moura Cardoso') },
  turkish: { m: w('Emre Can Burak Kerem Mert Selim Ozan Deniz'), f: w('Elif Zeynep Defne Aylin Selin Leyla Ceren Naz'), l: w('Yilmaz Demir Kaya Aydin Arslan Koç Polat Erdem') },
  seasian: { m: w('Anan Minh Bayu Paolo Somchai Duc Rizal Adit'), f: w('Mali Linh Dewi Ligaya Ploy Thuy Putri Amihan'), l: w('Santoso Tran Reyes Suwan Pham Wijaya Cruz Srisai') },
};
// code, name, pool, currency symbol, units per dollar, cities, tax, monarchy, cost level
const c = (code, name, pool, sym, rate, cities, tax, royal = 0, col = 1) => ({ code, name, pool, sym, rate, cities: cities.split('|'), tax, royal, col });
export const COUNTRIES = [
  c('USA', 'United States', 'anglo', '$', 1, 'Chicago|Austin|Seattle|Miami|New York|Denver|Los Angeles', .24),
  c('GBR', 'United Kingdom', 'anglo', '£', .78, 'London|Leeds|Bristol|Glasgow|Cardiff|Manchester', .28, 1),
  c('CAN', 'Canada', 'anglo', 'C$', 1.35, 'Toronto|Vancouver|Halifax|Calgary|Winnipeg', .27),
  c('AUS', 'Australia', 'anglo', 'A$', 1.5, 'Sydney|Melbourne|Perth|Hobart|Brisbane', .27),
  c('NZL', 'New Zealand', 'anglo', 'NZ$', 1.6, 'Auckland|Wellington|Dunedin|Christchurch', .25),
  c('IRL', 'Ireland', 'anglo', '€', .92, 'Dublin|Cork|Galway|Limerick', .3),
  c('FRA', 'France', 'french', '€', .92, 'Paris|Lyon|Marseille|Nantes|Lille', .33),
  c('DEU', 'Germany', 'german', '€', .92, 'Berlin|Hamburg|Munich|Leipzig|Cologne', .34),
  c('AUT', 'Austria', 'german', '€', .92, 'Vienna|Graz|Salzburg|Linz', .33),
  c('ESP', 'Spain', 'spanish', '€', .92, 'Madrid|Seville|Valencia|Bilbao|Barcelona', .29, 1),
  c('ITA', 'Italy', 'italian', '€', .92, 'Rome|Turin|Naples|Bologna|Palermo', .32),
  c('NLD', 'Netherlands', 'german', '€', .92, 'Amsterdam|Utrecht|Rotterdam|Groningen', .34, 1),
  c('SWE', 'Sweden', 'nordic', 'kr ', 10.4, 'Stockholm|Gothenburg|Malmö|Uppsala', .36, 1),
  c('NOR', 'Norway', 'nordic', 'kr ', 10.6, 'Oslo|Bergen|Trondheim|Tromsø', .35, 1),
  c('DNK', 'Denmark', 'nordic', 'kr ', 6.9, 'Copenhagen|Aarhus|Odense|Aalborg', .37, 1),
  c('POL', 'Poland', 'slavic', 'zł ', 4, 'Warsaw|Kraków|Gdańsk|Wrocław', .22, 0, .7),
  c('CZE', 'Czechia', 'slavic', 'Kč ', 23, 'Prague|Brno|Ostrava|Plzeň', .2, 0, .75),
  c('UKR', 'Ukraine', 'slavic', '₴', 40, 'Kyiv|Lviv|Odesa|Kharkiv', .19, 0, .5),
  c('TUR', 'Türkiye', 'turkish', '₺', 33, 'Istanbul|Ankara|Izmir|Bursa', .2, 0, .6),
  c('IND', 'India', 'indian', '₹', 84, 'Mumbai|Chennai|Kolkata|Jaipur|Bengaluru', .18, 0, .45),
  c('JPN', 'Japan', 'japanese', '¥', 150, 'Tokyo|Osaka|Sapporo|Kyoto|Fukuoka', .26, 1),
  c('CHN', 'China', 'chinese', 'CN¥', 7.2, 'Shanghai|Chengdu|Beijing|Xiamen|Wuhan', .2, 0, .7),
  c('KOR', 'South Korea', 'korean', '₩', 1350, 'Seoul|Busan|Daegu|Jeju City', .23),
  c('THA', 'Thailand', 'seasian', '฿', 35, 'Bangkok|Chiang Mai|Phuket|Khon Kaen', .15, 1, .5),
  c('VNM', 'Vietnam', 'seasian', '₫', 25000, 'Hanoi|Da Nang|Huế|Ho Chi Minh City', .14, 0, .45),
  c('PHL', 'Philippines', 'seasian', '₱', 57, 'Manila|Cebu|Davao|Baguio', .17, 0, .5),
  c('BRA', 'Brazil', 'luso', 'R$', 5.2, 'São Paulo|Recife|Salvador|Curitiba|Rio de Janeiro', .22, 0, .6),
  c('PRT', 'Portugal', 'luso', '€', .92, 'Lisbon|Porto|Braga|Faro', .29, 0, .85),
  c('MEX', 'Mexico', 'spanish', 'MX$', 18, 'Mexico City|Oaxaca|Mérida|Guadalajara', .19, 0, .6),
  c('ARG', 'Argentina', 'spanish', 'AR$', 950, 'Buenos Aires|Córdoba|Mendoza|Rosario', .23, 0, .55),
  c('NGA', 'Nigeria', 'african', '₦', 1500, 'Lagos|Abuja|Ibadan|Enugu', .13, 0, .4),
  c('KEN', 'Kenya', 'african', 'KSh ', 130, 'Nairobi|Mombasa|Kisumu|Nakuru', .17, 0, .45),
  c('ZAF', 'South Africa', 'african', 'R', 18, 'Cape Town|Durban|Johannesburg|Gqeberha', .24, 0, .55),
  c('EGY', 'Egypt', 'arabic', 'E£', 48, 'Cairo|Alexandria|Luxor|Aswan', .14, 0, .4),
  c('JOR', 'Jordan', 'arabic', 'JD ', .71, 'Amman|Irbid|Aqaba|Zarqa', .13, 1, .6),
  c('MAR', 'Morocco', 'arabic', 'DH ', 10, 'Casablanca|Fez|Marrakesh|Tangier', .18, 1, .5),
];
export const ZOD = [[20, 'Capricorn'], [19, 'Aquarius'], [21, 'Pisces'], [20, 'Aries'], [21, 'Taurus'], [21, 'Gemini'], [23, 'Cancer'], [23, 'Leo'], [23, 'Virgo'], [23, 'Libra'], [22, 'Scorpio'], [22, 'Sagittarius'], [32, 'Capricorn']];
export const MONTHS = w('January February March April May June July August September October November December');
export const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const TALENTS = { none: 'None', academic: 'Academics', acting: 'Acting', athletic: 'Athletics', music: 'Music', charm: 'Charm', business: 'Business', crime: 'Mischief', magic: 'The uncanny' };

// Jobs: title track, field, base pay, requirement: none | hs | deg:<major|any> | grad:<school>
const j = (id, field, ranks, pay, req, o = {}) => ({ id, field, ranks: ranks.split('|'), pay, req, ...o });
export const JOBS = [
  j('cleaner', 'Services', 'Cleaner|Lead Cleaner|Site Supervisor', 24000, 'none'),
  j('barista', 'Food', 'Barista|Shift Lead|Café Manager', 25000, 'none'),
  j('cook', 'Food', 'Line Cook|Sous Chef|Head Chef|Executive Chef', 28000, 'none'),
  j('retail', 'Retail', 'Shop Assistant|Floor Supervisor|Store Manager|Regional Manager', 25000, 'none'),
  j('farm', 'Outdoors', 'Farmhand|Crop Lead|Farm Manager', 26000, 'none'),
  j('driver', 'Transport', 'Delivery Driver|Route Lead|Depot Manager', 32000, 'none', { lic: 'Driving' }),
  j('trucker', 'Transport', 'Haulage Driver|Senior Haulier|Fleet Manager', 47000, 'none', { lic: 'Driving' }),
  j('builder', 'Trades', 'Labourer|Bricklayer|Site Foreman|Contractor', 33000, 'none'),
  j('plumber', 'Trades', 'Apprentice Plumber|Plumber|Master Plumber', 38000, 'hs'),
  j('electric', 'Trades', 'Apprentice Electrician|Electrician|Master Electrician', 41000, 'hs'),
  j('mechanic', 'Trades', 'Garage Trainee|Mechanic|Workshop Manager', 35000, 'hs'),
  j('hair', 'Services', 'Salon Junior|Stylist|Salon Manager', 27000, 'hs'),
  j('office', 'Office', 'Office Assistant|Coordinator|Office Manager|Operations Director', 34000, 'hs'),
  j('bank', 'Finance', 'Bank Teller|Loan Officer|Branch Manager', 36000, 'hs'),
  j('police', 'Public Service', 'Police Cadet|Constable|Sergeant|Inspector|Chief of Police', 46000, 'hs', { clean: 1 }),
  j('fire', 'Public Service', 'Firefighter|Lieutenant|Captain|Fire Chief', 48000, 'hs'),
  j('guard', 'Public Service', 'Prison Officer|Senior Officer|Warden', 42000, 'hs', { clean: 1 }),
  j('post', 'Public Service', 'Mail Carrier|Sorting Lead|Postmaster', 39000, 'hs'),
  j('zoo', 'Outdoors', 'Junior Zookeeper|Zookeeper|Head Keeper|Zoo Director', 33000, 'hs'),
  j('garden', 'Outdoors', 'Gardener|Landscaper|Head Gardener', 29000, 'none'),
  j('mortuary', 'Services', 'Funeral Assistant|Embalmer|Funeral Director', 38000, 'hs'),
  j('cabin', 'Transport', 'Cabin Crew|Purser|Cabin Services Manager', 37000, 'hs'),
  j('pilot', 'Transport', 'First Officer|Airline Captain|Chief Pilot', 92000, 'hs', { lic: 'Pilot' }),
  j('teacher', 'Education', 'Teaching Assistant|Teacher|Department Head|Head Teacher', 41000, 'deg:any', { clean: 1 }),
  j('prof', 'Education', 'Lecturer|Associate Professor|Professor|Dean', 68000, 'grad:Doctorate'),
  j('library', 'Education', 'Library Clerk|Librarian|Chief Librarian', 37000, 'deg:any'),
  j('dev', 'Technology', 'Junior Developer|Developer|Senior Developer|Engineering Lead|Chief Technology Officer', 74000, 'deg:Computer Science'),
  j('data', 'Technology', 'Data Analyst|Data Scientist|Head of Data', 70000, 'deg:Mathematics'),
  j('game', 'Technology', 'Games Tester|Games Designer|Creative Director', 48000, 'deg:Computer Science'),
  j('support', 'Technology', 'Help Desk Agent|Systems Administrator|IT Manager', 39000, 'hs'),
  j('account', 'Finance', 'Junior Accountant|Accountant|Senior Accountant|Finance Director', 56000, 'deg:Finance'),
  j('trader', 'Finance', 'Junior Trader|Trader|Fund Manager|Managing Director', 88000, 'deg:Finance'),
  j('market', 'Office', 'Marketing Assistant|Brand Manager|Marketing Director', 45000, 'deg:Marketing'),
  j('hr', 'Office', 'People Assistant|People Partner|Head of People', 44000, 'deg:Psychology'),
  j('ceo', 'Office', 'Management Trainee|Division Head|Vice President|Chief Executive', 82000, 'grad:Business School'),
  j('journal', 'Media', 'Cub Reporter|Journalist|News Editor|Editor in Chief', 40000, 'deg:English'),
  j('anchor', 'Media', 'Production Runner|Field Reporter|News Anchor', 42000, 'deg:Communications', { fame: 1 }),
  j('design', 'Media', 'Junior Designer|Designer|Art Director', 46000, 'deg:Art'),
  j('translator', 'Office', 'Translator|Senior Translator|Diplomatic Interpreter', 49000, 'deg:Languages'),
  j('archaeo', 'Science', 'Dig Assistant|Archaeologist|Expedition Leader', 47000, 'deg:History'),
  j('bio', 'Science', 'Lab Technician|Biologist|Principal Scientist', 53000, 'deg:Biology'),
  j('chem', 'Science', 'Lab Technician|Chemist|Head of Research', 55000, 'deg:Chemistry'),
  j('physic', 'Science', 'Research Assistant|Physicist|Lead Physicist', 66000, 'deg:Physics'),
  j('civil', 'Engineering', 'Graduate Engineer|Civil Engineer|Principal Engineer', 65000, 'deg:Engineering'),
  j('aero', 'Engineering', 'Graduate Engineer|Aerospace Engineer|Programme Director', 74000, 'deg:Engineering'),
  j('arch', 'Engineering', 'Drafting Assistant|Architect|Lead Architect', 60000, 'deg:Architecture'),
  j('social', 'Health', 'Social Work Assistant|Social Worker|Services Director', 43000, 'deg:Psychology', { clean: 1 }),
  j('nurse', 'Health', 'Staff Nurse|Charge Nurse|Matron', 58000, 'deg:Nursing'),
  j('para', 'Health', 'Trainee Paramedic|Paramedic|Ambulance Chief', 44000, 'hs'),
  j('physio', 'Health', 'Junior Physiotherapist|Physiotherapist|Clinic Director', 57000, 'deg:Biology'),
  j('doctor', 'Health', 'Resident Doctor|Physician|Consultant|Chief of Medicine', 118000, 'grad:Medical School'),
  j('surgeon', 'Health', 'Surgical Resident|Surgeon|Chief Surgeon', 165000, 'grad:Medical School', { smart: 80 }),
  j('dentist', 'Health', 'Associate Dentist|Dentist|Practice Owner', 128000, 'grad:Dental School'),
  j('vet', 'Health', 'Junior Vet|Veterinarian|Practice Owner', 86000, 'grad:Veterinary School'),
  j('pharma', 'Health', 'Pharmacist|Lead Pharmacist|Pharmacy Director', 98000, 'grad:Pharmacy School'),
  j('psych', 'Health', 'Trainee Psychologist|Psychologist|Clinical Director', 79000, 'grad:Doctorate'),
  j('lawyer', 'Law', 'Junior Associate|Senior Associate|Partner|Managing Partner', 105000, 'grad:Law School', { clean: 1 }),
  j('judge', 'Law', 'Magistrate|Judge|High Court Justice', 148000, 'grad:Law School', { clean: 1, age: 38 }),
  j('priest', 'Community', 'Novice|Minister|Senior Minister', 31000, 'hs'),
  j('astro', 'Science', 'Observatory Assistant|Astronomer|Observatory Director', 64000, 'deg:Physics'),
];
export const PART = [['Dog Walker', 12, 5], ['Babysitter', 13, 7], ['Lawn Mower', 11, 5], ['Paper Round', 9, 4], ['Lifeguard', 15, 11], ['Shelf Stacker', 13, 10], ['Tutor', 22, 7], ['Cinema Usher', 13, 11], ['Pizza Maker', 14, 13], ['Ice Rink Attendant', 13, 9], ['Library Helper', 12, 8], ['Car Washer', 13, 11]];
export const GIGS = [['Assemble a neighbour\'s flat-pack wardrobe', 60], ['Walk six dogs at once', 45], ['Proofread a romance novel', 90], ['Stand in line for a stranger', 40], ['Clear out a garage', 80], ['Hand out flyers in a sandwich costume', 55], ['Photograph a school play', 110], ['Test an app that keeps crashing', 75], ['Fix a wobbly fence', 70], ['Translate a menu', 50]];
export const MAJORS = w('Art Biology Chemistry Communications English Finance History Languages Marketing Mathematics Nursing Physics Psychology Engineering Architecture Music').concat(['Computer Science', 'Political Science']);
export const GRAD = { 'Medical School': [['Biology', 'Chemistry', 'Nursing'], 4, 48000, 78], 'Law School': [['Political Science', 'English', 'History', 'Finance'], 3, 42000, 70], 'Business School': [['any'], 2, 45000, 62], 'Dental School': [['Biology', 'Chemistry'], 4, 46000, 72], 'Veterinary School': [['Biology', 'Chemistry'], 4, 38000, 68], 'Pharmacy School': [['Chemistry', 'Biology'], 3, 36000, 68], 'Doctorate': [['any'], 4, 18000, 74] };
export const CLUBS = ['Football Team', 'Swim Team', 'Track Team', 'Drama Club', 'Choir', 'Jazz Band', 'Chess Club', 'Debate Society', 'Robotics Club', 'School Paper', 'Gardening Club', 'Cookery Club'];
export const CLIQUES = [['The Bookworms', 'smart'], ['The Athletes', 'ath'], ['The Trendsetters', 'looks'], ['The Theatre Crowd', 'act'], ['The Back Row', 'wild'], ['The Gamers', 'smart'], ['The Do-Gooders', 'karma']];
export const SCHOOLN = ['Willowbrook', 'Harbour Road', 'Kingsmere', 'Alderton', 'Fernhill', 'North Quay', 'Saint Osmund\'s', 'Larkfield', 'Oakhaven', 'Castle Street', 'Copperfield'];
export const COMPANIES = ['Tandem & Rye', 'Bluefinch Group', 'Orbit Supply', 'Penny Harbour', 'Greenlatch', 'Northlight', 'Copper Kettle Co.', 'Pagoda Works', 'Sundial Partners', 'Fathom', 'Marlow & Daughters', 'Umbra Systems', 'Little Anchor', 'Quartermain', 'Tallgrass'];

export const ILLS = { // severity: yearly health hit, death %, cure %, weight, min age, plain description
  'the flu': [4, 0, 95, 20, 0], 'chickenpox': [3, 0, 95, 6, 2], 'an ear infection': [2, 0, 96, 9, 0], 'strep throat': [3, 0, 95, 9, 3], 'food poisoning': [5, 0, 95, 9, 4], 'migraines': [4, 0, 60, 7, 12], 'asthma': [4, 1, 55, 5, 3], 'a slipped disc': [6, 0, 60, 5, 30], 'high blood pressure': [6, 2, 65, 8, 35], 'arthritis': [6, 0, 35, 9, 50], 'depression': [4, 0, 60, 7, 14], 'anxiety': [3, 0, 60, 8, 12], 'pneumonia': [12, 5, 80, 5, 0], 'diabetes': [7, 2, 40, 5, 25], 'heart disease': [14, 7, 45, 6, 45], 'cancer': [20, 12, 45, 5, 35], 'dementia': [14, 6, 8, 5, 68], 'kidney stones': [6, 0, 85, 5, 25], 'an ulcer': [6, 1, 80, 5, 22], 'Lyme disease': [8, 1, 75, 3, 6],
};
export const ADDICT = ['alcohol', 'gambling', 'nicotine', 'painkillers', 'shopping'];

export const HOUSES = [['Studio Flat', 95e3], ['Mobile Home', 45e3], ['Canal Boat', 82e3], ['One-Bed Apartment', 160e3], ['Terraced House', 235e3], ['Cottage', 290e3], ['Family House', 390e3], ['Converted Lighthouse', 520e3], ['Loft', 610e3], ['Farmhouse', 740e3], ['Townhouse', 980e3], ['Beach House', 1.6e6], ['Penthouse', 3.2e6], ['Country Manor', 6.5e6], ['Castle', 14e6], ['Private Island', 38e6]];
export const CARS = [['Kestrel Mini', 9000, 'Car'], ['Dovetail Hatch', 16000, 'Car'], ['Larch Estate', 26000, 'Car'], ['Moss Pickup', 34000, 'Car'], ['Volta E3', 46000, 'Car'], ['Hartwell Saloon', 68000, 'Car'], ['Sable Roadster', 120000, 'Car'], ['Corvane GT', 310000, 'Car'], ['Zephyr Apex', 1.9e6, 'Car'], ['Ember 125 Scooter', 3200, 'Motorbike'], ['Rook 900', 14500, 'Motorbike'], ['Dinghy', 7000, 'Boat'], ['Sailing Sloop', 160000, 'Boat'], ['Motor Yacht', 4.8e6, 'Boat'], ['Two-Seat Prop Plane', 210000, 'Plane'], ['Light Jet', 5.4e6, 'Plane'], ['Helicopter', 1.7e6, 'Plane']];
export const GEMS = [['Silver Ring', 180], ['Pearl Earrings', 900], ['Gold Chain', 2400], ['Sapphire Pendant', 7800], ['Emerald Brooch', 21000], ['Diamond Watch', 58000], ['Ruby Tiara', 240000]];
export const INSTR = [['Ukulele', 90], ['Guitar', 420], ['Keyboard', 650], ['Violin', 1400], ['Drum Kit', 1800], ['Saxophone', 2100], ['Grand Piano', 42000]];
export const PETS = { Dog: ['Terrier', 'Collie', 'Greyhound', 'Pug', 'Mutt'], Cat: ['Tabby', 'Tuxedo Cat', 'Siamese', 'Ginger Tom'], Rabbit: ['Lop', 'Dwarf Rabbit'], Parrot: ['Cockatiel', 'Macaw'], Tortoise: ['Tortoise'], Horse: ['Bay Mare', 'Shetland Pony'], Hedgehog: ['Hedgehog'], Snake: ['Corn Snake'], Goat: ['Pygmy Goat'], Otter: ['River Otter'] };
export const PETN = w('Biscuit Pickle Duke Mochi Waffles Gus Olive Captain Socks Pepper Banjo Noodle Turnip Queenie Marbles');
export const TREASURE = [['Cracked Teapot', 5], ['Victorian Doll', 40], ['Tin Robot', 60], ['Civil Defence Helmet', 90], ['Brass Sextant', 260], ['Whalebone Comb', 180], ['Jazz Shellac Record', 75], ['Moon Rock Chip', 9000], ['Pirate Doubloon', 1800], ['Roman Coin', 700], ['Bog Oak Carving', 330], ['Samurai Tsuba', 2600], ['Clockwork Canary', 4200], ['Lost Sonnet', 15000], ['Meteorite', 3500], ['Amber Beetle', 1100], ['Silent Film Reel', 640], ['Royal Snuffbox', 7400], ['Bronze Age Axe', 5200], ['Forged Masterpiece', 20], ['Genuine Masterpiece', 480000], ['Dodo Feather', 26000], ['Message in a Bottle', 15], ['Haunted Mirror', 313], ['Fossil Ammonite', 95], ['Crown Fragment', 62000], ['First Edition', 8800], ['Treasure Map Corner', 210], ['Opera Glasses', 130], ['Unopened Time Capsule', 510]];
export const ANIMALS = [['Red Squirrel', 1], ['Hedgehog', 1], ['Barn Owl', 1], ['Fox', 1], ['Badger', 1], ['Heron', 1], ['Grass Snake', 1], ['Roe Deer', 1], ['Kingfisher', 2], ['Pine Marten', 2], ['Wild Boar', 2], ['Osprey', 2], ['Otter', 2], ['Porcupine', 2], ['Moose', 2], ['Wolf', 3], ['Brown Bear', 3], ['Lynx', 3], ['Golden Eagle', 2], ['Wolverine', 3], ['Snow Leopard', 4], ['Albino Stag', 4], ['Pangolin', 4], ['Giant Salamander', 4]];
export const TRIPS = [['A caravan park', 300, 5], ['A lakeside cabin', 800, 7], ['A city break', 1500, 8], ['A beach resort', 3200, 11], ['A ski lodge', 4500, 11], ['A river cruise', 6000, 12], ['A safari', 9500, 15], ['A round-the-world tour', 38000, 20], ['A week in low orbit', 900000, 30]];
export const NETS = [['Chirpr', 'short posts'], ['Glimpse', 'photos'], ['Loopz', 'short videos'], ['Longform', 'long videos'], ['Mumble', 'podcasting']];
export const STOCKS = [['Bluefinch Rail', 42, .07, .14], ['Umbra Systems', 130, .11, .32], ['Copper Kettle Foods', 27, .05, .09], ['Volta Motors', 88, .1, .4], ['Fathom Shipping', 61, .06, .2], ['Greenlatch Energy', 19, .08, .28], ['Whole-Market Fund', 210, .07, .11], ['Government Bond', 100, .035, .01], ['BiscuitCoin', 3, .12, .95], ['Cheddarium', .4, .05, 1.3]];
export const TEAMS = { Football: ['Harbour City', 'Ironbridge Athletic', 'Vale Rovers', 'Lantern Town', 'Redcliffe United', 'Saltmarsh FC'], Basketball: ['Midtown Herons', 'Bay Comets', 'Prairie Bison', 'Granite Kings', 'Coastline Volts', 'Delta Foxes'], Baseball: ['River Owls', 'Copper Canaries', 'Lakeside Badgers', 'Summit Larks', 'Dockside Mules', 'Orchard Bees'], Hockey: ['Frostbite', 'Northern Pikes', 'Glacier Rams', 'Polar Lanterns', 'Tundra Wolves', 'Icehouse Owls'], Tennis: ['Solo Tour'] };
export const QUIZ = [ // driving theory; index of right answer is always 0, choices get shuffled
  ['A traffic light turns amber as you approach with room to stop. You should…', 'Stop safely', 'Speed up', 'Sound the horn'], ['Fog has cut visibility to a few car lengths. Which lights do you use?', 'Dipped headlights and fog lights', 'Full beam', 'Hazard lights only'], ['An ambulance with sirens is behind you. You should…', 'Pull over when safe and let it pass', 'Race ahead of it', 'Stop in the middle of the road'], ['You start to skid on ice. First move?', 'Ease off and steer into the skid', 'Brake hard', 'Turn the wheel sharply away'], ['A ball rolls into the road ahead. You…', 'Slow down, a child may follow', 'Swerve into the next lane', 'Carry on, balls are soft'], ['You feel sleepy on a long drive. Best response?', 'Stop somewhere safe and rest', 'Open the window and carry on', 'Drive faster to get home'], ['On a roundabout, who normally has priority?', 'Traffic already on it', 'The largest vehicle', 'Whoever honks first'], ['A pedestrian steps onto a crossing. You…', 'Stop and let them cross', 'Flash your lights and continue', 'Edge around them']];
export const FLAVOUR = { // small no-choice lines per life stage
  baby: ['You learned that spoons make noise.', 'You said your first word: “no”.', 'You took three steps and met the coffee table.', 'You refused every vegetable except peas, which you wore.', 'You laughed at the ceiling fan for an hour.', 'You ate a crayon. It was the green one.', 'You became suspicious of the vacuum cleaner.'],
  child: ['You lost a tooth and negotiated a better rate for it.', 'You built a den that broke several fire regulations.', 'You decided to be a dinosaur when you grow up.', 'You learned to ride a bike and to fall off one.', 'You buried a time capsule and forgot where.', 'You won a goldfish. It won’t last.', 'You read the same book eleven times.'],
  teen: ['You changed your signature four times.', 'You discovered a band nobody else has heard of.', 'You grew out of all your trousers at once.', 'You stopped talking to your family before noon.', 'You wrote a poem and hid it extremely well.', 'You learned that deodorant is not optional.'],
  adult: ['You found a grey hair and gave it a name.', 'You assembled a bookcase with only two screws left over.', 'You started having opinions about dishwashers.', 'You joined a gym and drove past it regularly.', 'You kept a houseplant alive all year.', 'You made a soup so good you told people about it.', 'You finally read the terms and conditions.', 'You learned the names of three neighbours.'],
  old: ['You told a story twice in one afternoon.', 'You won an argument with a pigeon.', 'You were given a cardigan and loved it.', 'You fell asleep during your own anecdote.', 'You learned a new card trick.', 'You now wake up at five by choice.', 'You corrected a museum guide.'],
};
export const HAIR = ['none', 'crop', 'side', 'curls', 'bob', 'long', 'bun', 'pigtails', 'spike', 'afro', 'mohawk', 'waves', 'fringe', 'braids'];
export const HAIRC = ['#1d1a1c', '#3b2417', '#6b4125', '#a5682a', '#d9a441', '#b5452c', '#8c8f94', '#e9e6df', '#2f6f8f', '#c2437a'];
export const SKIN = ['#fbdcc4', '#f1c7a3', '#dda677', '#c08552', '#96603a', '#6b4229', '#4a2d1f'];
export const EYEC = ['#3b2a1e', '#5b7f3a', '#3e7cb1', '#7a7f86', '#8a5a2b'];
export const FACIAL = ['none', 'stubble', 'moustache', 'beard', 'goatee'];
export const GLASS = ['none', 'round', 'square', 'shades'];
export const HATS = ['none', 'beanie', 'cap', 'flower', 'crown', 'headband', 'top hat', 'party hat'];
