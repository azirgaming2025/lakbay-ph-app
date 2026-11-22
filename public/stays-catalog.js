// Public business contacts from linked sources; curated, not live vacancy information.
const REGIONAL_STAYS = [
  {
    "destinationId": "batad",
    "id": "batad-view-inn",
    "name": "Batad View Inn and Restaurant",
    "type": "Guesthouses & homestays",
    "area": "Batad",
    "address": "Batad, Banaue, Ifugao",
    "details": "Inn and restaurant for a stay near the Batad terraces. Confirm walking access before arrival.",
    "phones": [
      "+63 916 984 8380"
    ],
    "email": "",
    "website": "",
    "source": "https://www.google.com.my/travel/hotels/entity/ChoI2eiMxYq5-aWOARoNL2cvMTFjczZrX2ZxZBAB",
    "detailsSource": "https://www.google.com.my/travel/hotels/entity/ChoI2eiMxYq5-aWOARoNL2cvMTFjczZrX2ZxZBAB",
    "sourceKind": "Public directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "batad",
    "id": "ramons-homestay",
    "name": "Ramon’s Homestay",
    "type": "Guesthouses & homestays",
    "area": "Batad",
    "address": "Batad Trail, Banaue, Ifugao",
    "details": "Homestay near the terrace landscape. Public directory contact; reconfirm directly before travelling.",
    "phones": [
      "+63 935 130 2911"
    ],
    "email": "",
    "website": "",
    "source": "https://www.google.com.ph/travel/hotels/entity/ChkI5cDGke64rPBCGg0vZy8xMWMxcTgwOGRfEAE",
    "detailsSource": "https://www.google.com.ph/travel/hotels/entity/ChkI5cDGke64rPBCGg0vZy8xMWMxcTgwOGRfEAE",
    "sourceKind": "Public directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "batad",
    "id": "batad-pension",
    "name": "Batad Pension and Restaurant",
    "type": "Guesthouses & homestays",
    "area": "Batad",
    "address": "Batad, Banaue, Ifugao",
    "details": "Local pension and restaurant; ask about room arrangements and access on foot.",
    "phones": [
      "+63 927 450 3148"
    ],
    "email": "",
    "website": "",
    "source": "https://www.google.com.my/travel/hotels/entity/ChkIltiD6uCgpqF4Gg0vZy8xMWY0d3RiYmZ5EAE",
    "detailsSource": "https://www.google.com.my/travel/hotels/entity/ChkIltiD6uCgpqF4Gg0vZy8xMWY0d3RiYmZ5EAE",
    "sourceKind": "Public directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "vigan",
    "id": "my-vigan-home",
    "name": "My Vigan Home Hotel",
    "type": "Hotels & resorts",
    "area": "Vigan centre",
    "address": "Plaridel corner Bonifacio Streets, Vigan City, Ilocos Sur",
    "details": "Central hotel base for exploring Vigan’s heritage streets.",
    "phones": [
      "+63 917 798 0429",
      "+63 77 722 6986"
    ],
    "email": "info@mvhotels.com.ph",
    "website": "https://www.mvhotels.com.ph/",
    "source": "https://www.mvhotels.com.ph/contact",
    "detailsSource": "https://www.mvhotels.com.ph/contact",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "vigan",
    "id": "safari-vigan",
    "name": "Safari Hotel & Villas",
    "type": "Hotels & resorts",
    "area": "Bulala",
    "address": "Katipunan Street, Barangay Bulala, Vigan City, Ilocos Sur",
    "details": "Hotel and villa accommodation outside the heritage centre. Ask about transfers and room options.",
    "phones": [
      "+63 977 064 1580"
    ],
    "email": "info@safarivigan.com",
    "website": "https://safarivigan.com/",
    "source": "https://safarivigan.com/index.php/contact-us",
    "detailsSource": "https://safarivigan.com/index.php/contact-us",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "vigan",
    "id": "diversion-vigan",
    "name": "Diversion Vigan Transient & Private Villa",
    "type": "Apartments & villas",
    "area": "Cabalangegan",
    "address": "Diversion Road, Barangay Cabalangegan, Vigan City, Ilocos Sur",
    "details": "Transient rooms and private poolside villas; contact the operator for group or exclusive-use stays.",
    "phones": [
      "+63 917 568 1408",
      "+63 917 156 2062",
      "+63 991 296 0718"
    ],
    "email": "reservations@diversionvigan.ph",
    "website": "https://www.viganbooking.com/",
    "source": "https://www.viganbooking.com/",
    "detailsSource": "https://www.viganbooking.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "intramuros",
    "id": "bayleaf-intramuros",
    "name": "The Bayleaf Intramuros",
    "type": "Hotels & resorts",
    "area": "Inside Intramuros",
    "address": "Muralla corner Victoria Streets, Intramuros, Manila",
    "details": "Hotel inside the walled city, with rooftop dining and access to heritage sights.",
    "phones": [
      "+63 2 5318 5000",
      "+63 2 5328 3170"
    ],
    "email": "tbi-inquiry@thebayleaf.com.ph",
    "website": "https://www.thebayleaf.com.ph/intramuros/",
    "source": "https://www.thebayleaf.com.ph/contact/",
    "detailsSource": "https://www.thebayleaf.com.ph/contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "intramuros",
    "id": "white-knight-intramuros",
    "name": "White Knight Hotel Intramuros",
    "type": "Hotels & resorts",
    "area": "Inside Intramuros",
    "address": "Plaza San Luis Complex, General Luna corner Urdaneta Street, Intramuros, Manila",
    "details": "Rooms and suites within the Plaza San Luis heritage complex.",
    "phones": [
      "+63 2 5310 6114",
      "+63 915 465 2487"
    ],
    "email": "whiteknighthotel@gmail.com",
    "website": "https://whiteknighthotel-intramuros.com/",
    "source": "https://whiteknighthotel-intramuros.com/",
    "detailsSource": "https://whiteknighthotel-intramuros.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "intramuros",
    "id": "manila-hotel",
    "name": "The Manila Hotel",
    "type": "Hotels & resorts",
    "area": "Nearby: Ermita",
    "address": "One Rizal Park, Ermita, Manila",
    "details": "Nearby base outside Intramuros, beside Rizal Park. Arrange travel to the walled city.",
    "phones": [
      "+63 2 8527 0011"
    ],
    "email": "",
    "website": "https://www.manila-hotel.com.ph/",
    "source": "https://www.manila-hotel.com.ph/about-the-manila-hotel/contact/",
    "detailsSource": "https://www.manila-hotel.com.ph/about-the-manila-hotel/contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "sagada",
    "id": "misty-lodge",
    "name": "Misty Lodge",
    "type": "Guesthouses & homestays",
    "area": "Patay",
    "address": "Patay, Sagada, Mountain Province",
    "details": "Lodge listed in the municipal tourism accommodation directory; ask about rooms and parking.",
    "phones": [
      "+63 926 123 5240"
    ],
    "email": "",
    "website": "",
    "source": "https://tourism.sagada.gov.ph/accredited-partners/",
    "detailsSource": "https://tourism.sagada.gov.ph/accredited-partners/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "sagada",
    "id": "lodge-labanet",
    "name": "Lodge Labanet",
    "type": "Guesthouses & homestays",
    "area": "Patay",
    "address": "Patay, Sagada, Mountain Province",
    "details": "Local lodge listed by Sagada Tourism. Confirm room availability and check-in arrangements.",
    "phones": [
      "+63 920 948 3133"
    ],
    "email": "",
    "website": "",
    "source": "https://tourism.sagada.gov.ph/accredited-partners/",
    "detailsSource": "https://tourism.sagada.gov.ph/accredited-partners/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "sagada",
    "id": "challeya-cottages",
    "name": "Challeya Cottages and Homestay",
    "type": "Guesthouses & homestays",
    "area": "Patay",
    "address": "Patay, Sagada, Mountain Province",
    "details": "Cottages and homestay accommodation listed by the municipal tourism office.",
    "phones": [
      "+63 917 128 5411"
    ],
    "email": "",
    "website": "",
    "source": "https://tourism.sagada.gov.ph/accredited-partners/",
    "detailsSource": "https://tourism.sagada.gov.ph/accredited-partners/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "batanes",
    "id": "fundacion-pacita",
    "name": "Fundacion Pacita",
    "type": "Hotels & resorts",
    "area": "Tukon, Basco",
    "address": "Sitio Tukon, Chanarian-Tukon, Basco, Batanes",
    "details": "A Basco hotel base in the Tukon area. Ask about transfers and room options.",
    "phones": [
      "+63 920 972 0014"
    ],
    "email": "inquiries@fundacionpacita.com",
    "website": "https://www.fundacionpacita.com/",
    "source": "https://www.fundacionpacita.com/contact-us.html",
    "detailsSource": "https://www.fundacionpacita.com/contact-us.html",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "batanes",
    "id": "villa-de-babat",
    "name": "Villa de Babat",
    "type": "Guesthouses & homestays",
    "area": "Basco",
    "address": "305 Reyes Street, Kayvaluganan, Basco, Batanes",
    "details": "Bed-and-breakfast accommodation with twin, double, triple and family room options.",
    "phones": [
      "+63 949 411 9303",
      "+63 915 192 8276"
    ],
    "email": "villadebabat@gmail.com",
    "website": "https://www.villadebabatbatanes.com/",
    "source": "https://www.villadebabatbatanes.com/",
    "detailsSource": "https://www.villadebabatbatanes.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "batanes",
    "id": "rl-puriran",
    "name": "RL Puriran’s Homestay",
    "type": "Guesthouses & homestays",
    "area": "Basco",
    "address": "Contra Costa Road, Basco, Batanes",
    "details": "Homestay inspired by traditional Ivatan stone houses; contact the operator for room and tour arrangements.",
    "phones": [
      "+63 947 893 7460",
      "+63 967 336 6702"
    ],
    "email": "",
    "website": "https://www.bataneshomestay.com/",
    "source": "https://www.bataneshomestay.com/",
    "detailsSource": "https://www.bataneshomestay.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "puerto-princesa",
    "id": "dolce-vita-palawan",
    "name": "Dolce Vita Hotel and Restaurant",
    "type": "Hotels & resorts",
    "area": "San Pedro",
    "address": "Victoria Romasanta Street, Wescom Road, San Pedro, Puerto Princesa, Palawan",
    "details": "Hotel and restaurant listed by city tourism. City base; underground-river visits require a transfer to Sabang.",
    "phones": [
      "+63 917 503 2855",
      "+63 48 434 1560"
    ],
    "email": "info@hotels-palawan.com",
    "website": "",
    "source": "https://www.puertoprincesatourism.com/accommodations",
    "detailsSource": "https://www.puertoprincesatourism.com/accommodations",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "puerto-princesa",
    "id": "naedans-cabin",
    "name": "Naedan’s Cabin Rental",
    "type": "Apartments & villas",
    "area": "San Jose",
    "address": "Lomboy Street, Purok Bagong Pag-asa, San Jose, Puerto Princesa, Palawan",
    "details": "Cabin rental listed in the city tourism directory. Ask about occupancy, facilities and transport.",
    "phones": [
      "+63 930 306 3908"
    ],
    "email": "jireh040487@yahoo.com",
    "website": "",
    "source": "https://www.puertoprincesatourism.com/accommodations",
    "detailsSource": "https://www.puertoprincesatourism.com/accommodations",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "puerto-princesa",
    "id": "sesame-hilltop-villa",
    "name": "Sesame-Hilltop Villa Rental",
    "type": "Apartments & villas",
    "area": "Santa Monica",
    "address": "Beverly Hills Drive corner Mitra Road, Santa Monica, Puerto Princesa, Palawan",
    "details": "Villa rental listed by city tourism; confirm exclusive-use arrangements and current amenities directly.",
    "phones": [
      "+63 927 915 9202"
    ],
    "email": "mvuyehara@gmail.com",
    "website": "",
    "source": "https://www.puertoprincesatourism.com/accommodations",
    "detailsSource": "https://www.puertoprincesatourism.com/accommodations",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "mayon",
    "id": "hotel-st-ellis",
    "name": "Hotel St. Ellis",
    "type": "Hotels & resorts",
    "area": "Legazpi city centre",
    "address": "Rizal Street, Barangay Centro Bay-Bay, Legazpi City, Albay",
    "details": "Legazpi hotel base for exploring permitted Mayon viewpoints and the city.",
    "phones": [
      "+63 917 559 1917",
      "+63 917 113 7161"
    ],
    "email": "reservations@hotelstellis.com",
    "website": "https://hotelstellis.com/",
    "source": "https://hotelstellis.com/contact/",
    "detailsSource": "https://hotelstellis.com/contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "mayon",
    "id": "emerald-boutique",
    "name": "Emerald Boutique Hotel",
    "type": "Hotels & resorts",
    "area": "Old Albay",
    "address": "Marquez Street, Old Albay District, Legazpi City, Albay",
    "details": "Boutique hotel in Old Albay; contact the property for room options and local transport.",
    "phones": [
      "+63 917 322 5232"
    ],
    "email": "emeraldboutiquehotel@gmail.com",
    "website": "https://emeraldboutiquehotel.com/",
    "source": "https://emeraldboutiquehotel.com/contact-us",
    "detailsSource": "https://emeraldboutiquehotel.com/contact-us",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "mayon",
    "id": "homefort-family-hometel",
    "name": "Homefort Family Hometel",
    "type": "Guesthouses & homestays",
    "area": "Arimbay",
    "address": "ACC Building, Purok 4, Arimbay, Legazpi City, Albay",
    "details": "Family hometel in the city’s 2023 directory. Reconfirm contact and operating status before booking.",
    "phones": [
      "+63 917 315 2761"
    ],
    "email": "",
    "website": "",
    "source": "https://legazpi.gov.ph/accomodation-2/",
    "detailsSource": "https://legazpi.gov.ph/accomodation-2/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "baguio",
    "id": "john-hay-garden",
    "name": "John Hay Hotels — Garden Wing",
    "type": "Hotels & resorts",
    "area": "Camp John Hay",
    "address": "Ordonio Drive, Camp John Hay, Baguio City, Benguet",
    "details": "Formerly The Manor; hotel rooms and suites within Camp John Hay.",
    "phones": [
      "+63 939 986 4120",
      "+63 74 637 4721"
    ],
    "email": "reservationsatmanor@campjohnhayhotels.com",
    "website": "https://johnhayhotels.com/garden-wing/",
    "source": "https://johnhayhotels.com/contact-us/",
    "detailsSource": "https://johnhayhotels.com/contact-us/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "baguio",
    "id": "john-hay-forest",
    "name": "John Hay Hotels — Forest Wing",
    "type": "Hotels & resorts",
    "area": "Camp John Hay",
    "address": "Ordonio Drive, Camp John Hay, Baguio City, Benguet",
    "details": "Formerly The Forest Lodge; rooms and suites within Camp John Hay.",
    "phones": [
      "+63 919 082 8949",
      "+63 74 637 4721"
    ],
    "email": "reservationsatforestlodge@campjohnhayhotels.com",
    "website": "https://johnhayhotels.com/forest-wing/",
    "source": "https://johnhayhotels.com/contact-us/",
    "detailsSource": "https://johnhayhotels.com/contact-us/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "baguio",
    "id": "baguio-transient-apartments",
    "name": "Baguio Transient Apartments",
    "type": "Apartments & villas",
    "area": "Baguio City",
    "address": "Baguio City, Benguet",
    "details": "Self-catering apartment rentals for different group sizes. Ask the operator for the exact unit address.",
    "phones": [
      "+63 917 558 6896",
      "+63 74 661 4294"
    ],
    "email": "iza@baguiotransient.com",
    "website": "https://www.baguiotransient.com/",
    "source": "https://www.baguiotransient.com/contact-us",
    "detailsSource": "https://www.baguiotransient.com/contact-us",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "coron",
    "id": "coron-hilltop",
    "name": "Coron Hilltop View Resort",
    "type": "Hotels & resorts",
    "area": "Coron town",
    "address": "Barangay 6, Coron, Palawan",
    "details": "Resort accommodation listed by the Coron tourism directory. Confirm room options directly.",
    "phones": [
      "+63 968 853 2087"
    ],
    "email": "coronhilltopviewjames@gmail.com",
    "website": "",
    "source": "https://visitcoron.ph/hotels/",
    "detailsSource": "https://visitcoron.ph/hotels/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "coron",
    "id": "haisa-apartment",
    "name": "Haisa Apartment",
    "type": "Apartments & villas",
    "area": "Coron town",
    "address": "Barangay 1, Coron, Palawan",
    "details": "Apartment accommodation in Coron town. Ask about kitchens, guest capacity, and longer stays.",
    "phones": [
      "+63 975 858 4478"
    ],
    "email": "haisaperry@gmail.com",
    "website": "",
    "source": "https://visitcoron.ph/hotels/",
    "detailsSource": "https://visitcoron.ph/hotels/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "coron",
    "id": "paolyn-houseboats",
    "name": "Paolyn Houseboats Coron Island",
    "type": "Apartments & villas",
    "area": "Coron Island",
    "address": "Barangay Banuang Daan, Coron, Palawan",
    "details": "Houseboat accommodation around Coron Island. Confirm boat transfers and booking arrangements directly.",
    "phones": [
      "+63 906 014 2243"
    ],
    "email": "booking@paolynhouseboats.com",
    "website": "",
    "source": "https://visitcoron.ph/hotels/",
    "detailsSource": "https://visitcoron.ph/hotels/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "boracay",
    "id": "pinnacle-boracay",
    "name": "Pinnacle Resort & Villas",
    "type": "Hotels & resorts",
    "area": "Station 1",
    "address": "Station 1, Sitio Pinaungon, Barangay Balabag, Boracay, Malay, Aklan",
    "details": "Resort and villa accommodation in Station 1; airport transfers can be arranged.",
    "phones": [
      "+63 916 596 5866",
      "+63 995 815 1852"
    ],
    "email": "",
    "website": "https://pinnacleboracay.com/",
    "source": "https://pinnacleboracay.com/contact",
    "detailsSource": "https://pinnacleboracay.com/contact",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "boracay",
    "id": "villa-caemilla",
    "name": "Villa Caemilla Beach Boutique Hotel",
    "type": "Hotels & resorts",
    "area": "Station 3",
    "address": "Station 3, Angol, Barangay Manoc-Manoc, Boracay, Malay, Aklan",
    "details": "Beachfront boutique hotel on White Beach at Station 3.",
    "phones": [
      "+63 917 526 9449",
      "+63 936 288 3354"
    ],
    "email": "reservations@villacaemilla.com",
    "website": "https://www.villacaemilla.com/",
    "source": "https://www.villacaemilla.com/contact/",
    "detailsSource": "https://www.villacaemilla.com/contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "boracay",
    "id": "anahaw-apartments",
    "name": "Anahaw Apartments White Beach",
    "type": "Apartments & villas",
    "area": "Station 3",
    "address": "Ambulong Road, Station 3, Boracay, Malay, Aklan",
    "details": "Furnished apartments with kitchens near White Beach. Daily, weekly, and monthly rates are offered on inquiry.",
    "phones": [
      "+63 36 288 1046",
      "+63 930 585 5794"
    ],
    "email": "anahaw@gmx.com",
    "website": "https://anahaw-apartments.jimdosite.com/",
    "source": "https://anahaw-apartments.jimdosite.com/",
    "detailsSource": "https://anahaw-apartments.jimdosite.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "bohol",
    "id": "bohol-beach-club",
    "name": "Bohol Beach Club",
    "type": "Hotels & resorts",
    "area": "Panglao · Bohol base",
    "address": "Bolod, Panglao Island, Bohol",
    "details": "Panglao beach-resort base for exploring Bohol. Chocolate Hills requires a separate inland journey.",
    "phones": [
      "+63 38 411 0482",
      "+63 927 452 7054",
      "+63 999 992 1880"
    ],
    "email": "reservations@boholbeachclub.com.ph",
    "website": "https://boholbeachclub.com.ph/",
    "source": "https://boholbeachclub.com.ph/contact.html",
    "detailsSource": "https://boholbeachclub.com.ph/contact.html",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "bohol",
    "id": "loboc-river-resort",
    "name": "Loboc River Resort",
    "type": "Hotels & resorts",
    "area": "Loboc · Bohol countryside",
    "address": "Camayaan Road, Loboc, Bohol",
    "details": "Riverside accommodation in Loboc, an inland base for exploring Bohol and visiting the Chocolate Hills.",
    "phones": [
      "+63 38 422 0942",
      "+63 915 469 8515",
      "+63 999 929 8119"
    ],
    "email": "lobocriverresort@yahoo.com",
    "website": "https://lobocriverresort.com/",
    "source": "https://lobocriverresort.com/contact/",
    "detailsSource": "https://lobocriverresort.com/contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "bohol",
    "id": "aman-sinaya",
    "name": "Aman Sinaya Villas",
    "type": "Apartments & villas",
    "area": "Panglao · Bohol base",
    "address": "Purok 5, Daorong, Danao, Panglao, Bohol",
    "details": "Whole three-bedroom private villas with pool, kitchen, and gazebo. Panglao base, not adjacent to Chocolate Hills.",
    "phones": [
      "+63 928 759 8510",
      "+63 936 951 5415"
    ],
    "email": "info@bathalaresort.com",
    "website": "https://amansinayavillas.com/",
    "source": "https://amansinayavillas.com/reservation",
    "detailsSource": "https://amansinayavillas.com/reservation",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "moalboal",
    "id": "neptune-moalboal",
    "name": "Neptune Diving Resort Moalboal",
    "type": "Hotels & resorts",
    "area": "Panagsama",
    "address": "Panagsama Beach, Moalboal, Cebu",
    "details": "Dive-resort accommodation at Panagsama Beach; contact the Moalboal reception for room and diving arrangements.",
    "phones": [
      "+63 991 654 5330"
    ],
    "email": "moalboal@neptunediving.com",
    "website": "https://www.neptunediving.com/",
    "source": "https://www.neptunediving.com/contact/",
    "detailsSource": "https://www.neptunediving.com/contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "moalboal",
    "id": "bonita-oasis",
    "name": "Bonita Oasis Beach Resort",
    "type": "Hotels & resorts",
    "area": "Basdiot",
    "address": "Tubli Road, Basdiot, Moalboal, Cebu",
    "details": "Coastal resort with an outdoor pool and restaurant.",
    "phones": [
      "+63 32 511 0436",
      "+63 919 653 7716",
      "+63 968 701 7668"
    ],
    "email": "",
    "website": "https://bonitaoasis.com/",
    "source": "https://bonitaoasis.com/moalboal-resort-contact/",
    "detailsSource": "https://bonitaoasis.com/moalboal-resort-contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "moalboal",
    "id": "villa-silana",
    "name": "Villa Silana",
    "type": "Apartments & villas",
    "area": "Moalboal",
    "address": "Villa Silana, Moalboal, Cebu",
    "details": "Private villa with a pool and jacuzzi; ask about guest capacity and exclusive-use booking.",
    "phones": [
      "+63 962 040 5954"
    ],
    "email": "608422e2-600d-4b98-b502-4bd7841f98ea@inbox.lodgify.com",
    "website": "https://www.silana.ph/",
    "source": "https://www.silana.ph/contact",
    "detailsSource": "https://www.silana.ph/about",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "siquijor",
    "id": "coco-grove",
    "name": "Coco Grove Beach Resort",
    "type": "Hotels & resorts",
    "area": "San Juan",
    "address": "Tubod, San Juan, Siquijor",
    "details": "Beach-resort accommodation in Tubod. Listed numbers reach the Coco Travel Safaris booking office.",
    "phones": [
      "+63 917 314 1415",
      "+63 969 521 5658"
    ],
    "email": "",
    "website": "https://www.cocogrovebeachresort.com/",
    "source": "https://www.cocogrovebeachresort.com/contact-us/",
    "detailsSource": "https://siquijorprovince.com/accommodations/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "siquijor",
    "id": "kalachuchi",
    "name": "Kalachuchi Beach Resort",
    "type": "Apartments & villas",
    "area": "Enrique Villanueva",
    "address": "Bitaug, Enrique Villanueva, Siquijor",
    "details": "Private villa accommodation at a seaside resort in Bitaug.",
    "phones": [
      "+63 916 896 3806"
    ],
    "email": "resort@kalachuchi.com",
    "website": "https://www.kalachuchi.com/",
    "source": "https://www.kalachuchi.com/",
    "detailsSource": "https://www.kalachuchi.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "siquijor",
    "id": "omandam-homestay",
    "name": "Omandam Homestay",
    "type": "Guesthouses & homestays",
    "area": "Cantabon",
    "address": "Cantabon, Siquijor, Siquijor",
    "details": "Local homestay listed in the provincial accommodation directory. Confirm rooms and inclusions directly.",
    "phones": [
      "+63 975 291 2479"
    ],
    "email": "",
    "website": "",
    "source": "https://siquijorprovince.com/accommodations/",
    "detailsSource": "https://siquijorprovince.com/accommodations/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "apo-island",
    "id": "apo-beach-resort",
    "name": "Apo Island Beach Resort",
    "type": "Hotels & resorts",
    "area": "Apo Island",
    "address": "Apo Island, Dauin, Negros Oriental",
    "details": "On-island resort accommodation. Confirm current cottage availability, electricity arrangements, and boat access before traveling.",
    "phones": [
      "+63 939 915 5122",
      "+63 917 701 7150"
    ],
    "email": "",
    "website": "https://www.apoislandresort.com/",
    "source": "https://www.apoislandresort.com/contactus",
    "detailsSource": "https://www.apoislandresort.com/contactus",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "apo-island",
    "id": "marios-apo",
    "name": "Mario’s Scuba Diving and Homestay",
    "type": "Guesthouses & homestays",
    "area": "Apo Island",
    "address": "Apo Island, Dauin, Negros Oriental",
    "details": "Locally owned on-island homestay with private-room and dormitory options plus diving services.",
    "phones": [
      "+63 917 549 1998",
      "+63 936 092 4800"
    ],
    "email": "marspascobello@gmail.com",
    "website": "https://mariosscubadivinghomestay.com/",
    "source": "https://mariosscubadivinghomestay.com/about",
    "detailsSource": "https://mariosscubadivinghomestay.com/rooms",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "apo-island",
    "id": "atmosphere-dauin",
    "name": "Atmosphere Resorts & Spa",
    "type": "Hotels & resorts",
    "area": "Dauin · mainland base",
    "address": "Maayong Tubig, Dauin, Negros Oriental",
    "details": "Mainland resort in Dauin opposite Apo Island; visiting the island requires a separately arranged boat trip.",
    "phones": [
      "+63 917 136 7852",
      "+63 917 700 2048"
    ],
    "email": "enquiries@atmosphereresorts.com",
    "website": "https://atmosphereresorts.com/",
    "source": "https://atmosphereresorts.com/contact-us/",
    "detailsSource": "https://atmosphereresorts.com/about-us/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "bantayan",
    "id": "anika-island",
    "name": "Anika Island Resort",
    "type": "Hotels & resorts",
    "area": "Santa Fe",
    "address": "F. Roska Street, Barangay Okoy, Santa Fe, Bantayan Island, Cebu",
    "details": "Resort accommodation in Santa Fe with direct booking and reservation contacts.",
    "phones": [
      "+63 917 328 4898",
      "+63 998 531 1570"
    ],
    "email": "sales@anikaislandresort.com",
    "website": "https://anikaislandresort.com/",
    "source": "https://anikaislandresort.com/contact-us/",
    "detailsSource": "https://anikaislandresort.com/contact-us/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "bantayan",
    "id": "kota-beach",
    "name": "Kota Beach Resort",
    "type": "Hotels & resorts",
    "area": "Santa Fe",
    "address": "Santa Fe, Bantayan Island, Cebu",
    "details": "Santa Fe beach-resort accommodation. The official site directs booking inquiries to its phone numbers.",
    "phones": [
      "+63 32 436 5451",
      "+63 956 276 4410",
      "+63 948 799 3787"
    ],
    "email": "",
    "website": "https://www.kotabeachresort.com/",
    "source": "https://www.kotabeachresort.com/appointments",
    "detailsSource": "https://www.kotabeachresort.com/appointments",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "bantayan",
    "id": "hero-house",
    "name": "Hero House Bantayan",
    "type": "Apartments & villas",
    "area": "Santa Fe",
    "address": "Santa Fe, Bantayan Island, Cebu",
    "details": "Vacation apartments in Santa Fe with private kitchens. Ask the operator about apartment availability and longer stays.",
    "phones": [
      "+63 962 586 9288"
    ],
    "email": "info@herohousebantayan.com",
    "website": "https://herohousebantayan.com/",
    "source": "https://herohousebantayan.com/contact-hero-house-bantayan/",
    "detailsSource": "https://bantayanisland.info/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "iloilo",
    "id": "richmonde-iloilo",
    "name": "Richmonde Hotel Iloilo",
    "type": "Hotels & resorts",
    "area": "Mandurriao",
    "address": "Megaworld Boulevard corner Enterprise Road, Iloilo Business Park, Mandurriao, Iloilo City",
    "details": "Hotel accommodation in Iloilo Business Park with a dedicated room-reservations contact.",
    "phones": [
      "+63 33 328 7888",
      "+63 917 580 9642"
    ],
    "email": "stay@richmondeiloilo.com",
    "website": "https://www.richmondehoteliloilo.com.ph/",
    "source": "https://www.richmondehoteliloilo.com.ph/en/contact-us",
    "detailsSource": "https://www.richmondehoteliloilo.com.ph/en/contact-us",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "iloilo",
    "id": "citadines-amigo",
    "name": "Citadines Amigo Iloilo",
    "type": "Apartments & villas",
    "area": "City proper",
    "address": "Iznart Street, Iloilo City Proper, Iloilo City",
    "details": "Furnished serviced apartments; studio executive units include kitchens, and one-bedroom units have separate living areas.",
    "phones": [
      "+63 33 330 3838"
    ],
    "email": "frontoffice.cai@the-ascott.com",
    "website": "https://www.discoverasr.com/en/citadines/philippines/citadines-amigo-iloilo",
    "source": "https://www.discoverasr.com/en/citadines/philippines/citadines-amigo-iloilo/location",
    "detailsSource": "https://www.discoverasr.com/en/citadines/philippines/citadines-amigo-iloilo",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "iloilo",
    "id": "bed-bath-suites",
    "name": "Bed and Bath Serviced Suites",
    "type": "Hotels & resorts",
    "area": "Jaro",
    "address": "The B Lifestyle Complex, Diversion Road, Cuartero Highway, Jaro, Iloilo City",
    "details": "Serviced-suite accommodation at the B Lifestyle Complex in Jaro. Confirm room features directly.",
    "phones": [
      "+63 33 323 3333",
      "+63 977 833 3000"
    ],
    "email": "",
    "website": "https://www.blifestyleph.com/",
    "source": "https://www.blifestyleph.com/en/contactus",
    "detailsSource": "https://www.blifestyleph.com/en/contactus",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "siargao",
    "id": "siargao-manao",
    "name": "Manao Villas Siargao",
    "type": "Apartments & villas",
    "area": "Santa Fe, General Luna",
    "address": "Barangay Santa Fe, General Luna, Surigao del Norte, 8419",
    "details": "Private villas with outdoor kitchens and private pools near Mahaybo Beach.",
    "phones": [
      "+63 945 864 0350"
    ],
    "email": "hello@manao.ph",
    "website": "https://www.manao.ph/",
    "source": "https://www.manao.ph/get-in-touch",
    "detailsSource": "https://www.manao.ph/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "siargao",
    "id": "siargao-lagkaw",
    "name": "Lagkaw Siargao Beach Villas",
    "type": "Apartments & villas",
    "area": "Malinao, General Luna",
    "address": "Lot 2080 Camangahit Street, Purok 2, General Luna, Siargao, Philippines",
    "details": "Beach-villa accommodation in General Luna, with studio and patio-room options.",
    "phones": [
      "+63 956 514 7623"
    ],
    "email": "info@lagkawsiargao.com",
    "website": "https://lagkawsiargao.com/",
    "source": "https://lagkawsiargao.com/",
    "detailsSource": "https://lagkawsiargao.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "siargao",
    "id": "siargao-isla-cabana",
    "name": "Isla Cabana Siargao",
    "type": "Hotels & resorts",
    "area": "General Luna",
    "address": "General Luna, Siargao Island, Surigao del Norte, 8419",
    "details": "Resort accommodation in General Luna; contact the reservations team for current rooms and villa options.",
    "phones": [
      "+63 928 559 5244",
      "+63 917 180 9588"
    ],
    "email": "islacabanaresort@gmail.com",
    "website": "https://www.islacabanaresort.com/",
    "source": "https://www.islacabanaresort.com/contact-us.html",
    "detailsSource": "https://www.islacabanaresort.com/contact-us.html",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "camiguin",
    "id": "camiguin-highland",
    "name": "Camiguin Highland Resort",
    "type": "Hotels & resorts",
    "area": "Soro-Soro, Mambajao",
    "address": "Lakas, Soro-Soro, Mambajao, Camiguin Island, Philippines",
    "details": "Resort accommodation in inland Mambajao; ask directly about rooms, transfers, and current facilities.",
    "phones": [
      "+63 917 827 0200",
      "+63 917 771 7918"
    ],
    "email": "info@camiguinhighlandresort.com",
    "website": "https://camiguinhighlandresort.com/",
    "source": "https://camiguinhighlandresort.com/contact.html",
    "detailsSource": "https://camiguinhighlandresort.com/contact.html",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "camiguin",
    "id": "camiguin-bintana-naasag",
    "name": "Bintana Sa Paraiso · Naasag",
    "type": "Hotels & resorts",
    "area": "Naasag, Mambajao",
    "address": "Tangub, Naasag, Mambajao, Camiguin, 9100",
    "details": "Naasag resort rooms with private pools and ocean views. Specify the Naasag property when contacting reservations.",
    "phones": [
      "+63 997 068 3570",
      "+63 88 845 3841"
    ],
    "email": "bintanasaparaiso@gmail.com",
    "website": "https://bintanasaparaiso.com/",
    "source": "https://bintanasaparaiso.com/contact-us",
    "detailsSource": "https://bintanasaparaiso.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "camiguin",
    "id": "camiguin-paras",
    "name": "Paras Beach Resort",
    "type": "Hotels & resorts",
    "area": "Yumbing, Mambajao",
    "address": "Rocky Village, Yumbing, Mambajao, Camiguin, Philippines",
    "details": "Coastal accommodation in Yumbing; contact reservations for room, cottage, and family-stay options.",
    "phones": [
      "+63 917 715 2284",
      "+63 917 715 2285",
      "+63 999 429 7264"
    ],
    "email": "",
    "website": "https://www.parasbeachresortcamiguin.com/en/",
    "source": "https://www.parasbeachresortcamiguin.com/en/contactus",
    "detailsSource": "https://www.parasbeachresortcamiguin.com/en/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "samal",
    "id": "samal-chemas",
    "name": "Chema’s by the Sea",
    "type": "Hotels & resorts",
    "area": "Limao, Samal",
    "address": "Purok 5, Barangay Limao, Samal, Davao Region, 8119",
    "details": "Samal island resort in Limao; contact the property for room options and boat-transfer arrangements.",
    "phones": [
      "+63 917 723 5652",
      "+63 917 154 0929"
    ],
    "email": "reservations@chemasbythesea.com.ph",
    "website": "https://www.chemasbythesea.com.ph/",
    "source": "https://www.chemasbythesea.com.ph/contact.html",
    "detailsSource": "https://www.chemasbythesea.com.ph/contact.html",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "samal",
    "id": "samal-club",
    "name": "Club Samal Resort",
    "type": "Hotels & resorts",
    "area": "Caliclic, Babak",
    "address": "Caliclic, Babak, Island Garden City of Samal, Philippines",
    "details": "Resort accommodation in Babak; ask the property about rooms, transfers, and current inclusions.",
    "phones": [
      "+63 917 622 4967",
      "+63 999 220 0018"
    ],
    "email": "",
    "website": "https://clubsamalresorts.com/",
    "source": "https://clubsamalresorts.com/contact/",
    "detailsSource": "https://clubsamalresorts.com/contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "samal",
    "id": "samal-sunday-morning",
    "name": "Sunday Morning Beach House",
    "type": "Apartments & villas",
    "area": "Pangubatan, Kaputian",
    "address": "Purok 4, Barangay Pangubatan, Kaputian District, Island Garden City of Samal, 8119",
    "details": "Beach vacation home in Pangubatan; contact the owner about exclusive-use group stays and capacity.",
    "phones": [
      "+63 919 316 8697"
    ],
    "email": "sundaymorningbeach@gmail.com",
    "website": "https://sundaymorningbeach.com/",
    "source": "https://sundaymorningbeach.com/about",
    "detailsSource": "https://www.sikat.ph/accommodation/hotels/sunday-morning-beach-house-pangubatan-kaputian-davao-region-region-11-12054.html",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "lake-sebu",
    "id": "lake-sebu-dolores",
    "name": "Dolores Lake Resort",
    "type": "Hotels & resorts",
    "area": "Poblacion, Lake Sebu",
    "address": "Sitio Tokufol, Barangay Poblacion, Lake Sebu, South Cotabato",
    "details": "Resort accommodation in Sitio Tokufol listed by the provincial government. Confirm current rooms and inclusions directly.",
    "phones": [
      "+63 945 314 0079",
      "+63 952 594 1033"
    ],
    "email": "",
    "website": "",
    "source": "https://southcotabato.gov.ph/invest-in-south-cotabato/dot-12-accredited-tourism-establishments/",
    "detailsSource": "https://southcotabato.gov.ph/invest-in-south-cotabato/dot-12-accredited-tourism-establishments/",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "lake-sebu",
    "id": "lake-sebu-mountain-log",
    "name": "Lake Sebu Mountain Log Resort",
    "type": "Hotels & resorts",
    "area": "Lake Sebu",
    "address": "Surallah–Lake Sebu Road, Lake Sebu, South Cotabato, Philippines",
    "details": "Resort accommodation along the Lake Sebu road. Phone is from a public listing; reconfirm current room options.",
    "phones": [
      "+63 83 236 1052"
    ],
    "email": "",
    "website": "",
    "source": "https://www.google.com/travel/hotels/entity/ChkIsNL8ip-en-DoARoML2cvMTJxZmx6aHlxEAE",
    "detailsSource": "https://www.google.com/travel/hotels/entity/ChkIsNL8ip-en-DoARoML2cvMTJxZmx6aHlxEAE",
    "sourceKind": "Public directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "lake-sebu",
    "id": "lake-sebu-sa-balai",
    "name": "Sa Balai Lake View Resort",
    "type": "Hotels & resorts",
    "area": "Lamsufo, Lake Sebu",
    "address": "Sitio Lamsufo, Lake Sebu, South Cotabato, Philippines",
    "details": "Lake Sebu resort in Lamsufo. Public-directory contact; confirm room types, vacancies, and current services directly.",
    "phones": [
      "+63 975 278 3023"
    ],
    "email": "",
    "website": "",
    "source": "https://www.bizippines.com/sa-balai-lake-view-resort-0975-278-3023",
    "detailsSource": "https://www.bizippines.com/sa-balai-lake-view-resort-0975-278-3023",
    "sourceKind": "Public directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "enchanted-river",
    "id": "hinatuan-rock-island",
    "name": "Enchanted River Rock Island Resort",
    "type": "Hotels & resorts",
    "area": "Cambatong, Hinatuan",
    "address": "Barangay Cambatong, Hinatuan, Surigao del Sur, Philippines",
    "details": "Coastal island resort near Enchanted River. Confirm boat transfers from Cambatong pier; this is not riverfront accommodation.",
    "phones": [
      "+63 970 392 7577"
    ],
    "email": "vjeyza34@gmail.com",
    "website": "https://www.enchantedriverrockislandresort.com/",
    "source": "https://www.enchantedriverrockislandresort.com/",
    "detailsSource": "https://www.enchantedriverrockislandresort.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "enchanted-river",
    "id": "hinatuan-cjs-hometel",
    "name": "CJ’s Hometel",
    "type": "Guesthouses & homestays",
    "area": "Maharlika · town base",
    "address": "Maharlika, Hinatuan, Surigao del Sur, Philippines",
    "details": "Town accommodation listed by provincial tourism; a base for river excursions, not a stay beside the river.",
    "phones": [
      "+63 929 665 1641"
    ],
    "email": "",
    "website": "",
    "source": "https://surigaodelsur.gov.ph/tourism/hinatuan",
    "detailsSource": "https://surigaodelsur.gov.ph/tourism/hinatuan",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "enchanted-river",
    "id": "hinatuan-villa-juanita",
    "name": "Villa Juanita Hinatuan",
    "type": "Guesthouses & homestays",
    "area": "Maharlika · town base",
    "address": "Maharlika, Hinatuan, Surigao del Sur, Philippines",
    "details": "Maharlika accommodation listed by provincial tourism. Confirm room arrangements directly; travel is required to reach Enchanted River.",
    "phones": [
      "+63 920 606 1921"
    ],
    "email": "",
    "website": "",
    "source": "https://surigaodelsur.gov.ph/tourism/hinatuan",
    "detailsSource": "https://surigaodelsur.gov.ph/tourism/hinatuan",
    "sourceKind": "Official tourism directory",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "dahican",
    "id": "dahican-botona",
    "name": "Botona Dahican Beach Resort",
    "type": "Hotels & resorts",
    "area": "Dahican, Mati",
    "address": "Purok Maribojoc, Dahican, Mati City, Davao Oriental, 8200",
    "details": "Beach resort in Dahican; contact the property for current overnight accommodation and cottage arrangements.",
    "phones": [
      "+63 926 450 1253",
      "+63 935 532 6391"
    ],
    "email": "",
    "website": "https://www.botona.com/",
    "source": "https://www.botona.com/contact.html",
    "detailsSource": "https://www.botona.com/contact.html",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "dahican",
    "id": "dahican-amery",
    "name": "The Amery Luxury Palm Villas",
    "type": "Apartments & villas",
    "area": "Dahican, Mati",
    "address": "1550-D Dahican–Bobon Road, Mati City, Davao Oriental, 8200",
    "details": "Villa resort by Dahican beach. Ask about private pools, group capacity, and booking arrangements directly.",
    "phones": [
      "+63 917 794 6784",
      "+63 927 024 5352",
      "+63 82 293 2242"
    ],
    "email": "theameryvillas@gmail.com",
    "website": "https://www.theameryvillas.com/",
    "source": "https://www.theameryvillas.com/",
    "detailsSource": "https://www.theameryvillas.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "dahican",
    "id": "dahican-resort-spa",
    "name": "Dahican Beach Resort and Spa",
    "type": "Hotels & resorts",
    "area": "Dahican–Bobon Road, Mati",
    "address": "Dahican–Bobon Road, Mati City, Davao Oriental, Philippines",
    "details": "Resort on the Dahican–Bobon road; confirm current opening arrangements, room availability, and facilities directly.",
    "phones": [
      "+63 949 890 1880"
    ],
    "email": "",
    "website": "https://www.dahicanbeachresortandspa.com/",
    "source": "https://www.dahicanbeachresortandspa.com/contact/",
    "detailsSource": "https://www.dahicanbeachresortandspa.com/contact/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "zamboanga",
    "id": "zamboanga-garden-orchid",
    "name": "Garden Orchid Hotel",
    "type": "Hotels & resorts",
    "area": "Governor Camins Avenue",
    "address": "Governor Camins Avenue, Zamboanga City, 7000, Philippines",
    "details": "City hotel on Governor Camins Avenue; contact room reservations for current accommodation and transfer options.",
    "phones": [
      "+63 62 991 0031"
    ],
    "email": "fo.reservations@gardenorchidhotels.com",
    "website": "https://www.gardenorchidhotels.com/",
    "source": "https://www.gardenorchidhotels.com/contact-us",
    "detailsSource": "https://www.gardenorchidhotels.com/contact-us",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "zamboanga",
    "id": "zamboanga-marcian-garden",
    "name": "Marcian Garden Hotel",
    "type": "Hotels & resorts",
    "area": "Governor Camins Avenue",
    "address": "Governor Camins Avenue, Baliwasan, Zamboanga City, 7000",
    "details": "City hotel with a dedicated room-reservations team. Specify Marcian Garden rather than the separate Marcian Business Hotel.",
    "phones": [
      "+63 936 151 7008",
      "+63 62 991 2519"
    ],
    "email": "reservations@marciangardenhotel.com",
    "website": "https://www.marciangardenhotel.com/",
    "source": "https://www.marciangardenhotel.com/contact-us",
    "detailsSource": "https://www.marciangardenhotel.com/contact-us",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "zamboanga",
    "id": "zamboanga-residencia",
    "name": "Residencia Suites Hotel",
    "type": "Hotels & resorts",
    "area": "Santa Maria",
    "address": "Maestra Vicenta Street, Santa Maria, Zamboanga City, 7000",
    "details": "Hotel accommodation in Santa Maria; reservations accepts calls, Viber, and WhatsApp.",
    "phones": [
      "+63 917 315 5689",
      "+63 917 142 4971",
      "+63 62 991 5013"
    ],
    "email": "reservations@residenciasuiteshotel.com",
    "website": "https://www.residenciasuiteshotel.com/",
    "source": "https://www.residenciasuiteshotel.com/",
    "detailsSource": "https://www.residenciasuiteshotel.com/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  },
  {
    "destinationId": "intramuros",
    "id": "adriatico-suites",
    "name": "1775 Adriatico Suites",
    "type": "Apartments & villas",
    "area": "Nearby: Malate",
    "address": "1775 Adriatico Street, Malate, Manila",
    "details": "Serviced apartments with kitchens outside Intramuros. Long-term accommodation is available by direct arrangement.",
    "phones": [
      "+63 917 507 1775",
      "+63 2 8866 5512"
    ],
    "email": "info@adriaticosuites.com",
    "website": "https://www.adriaticosuites.com/",
    "source": "https://www.adriaticosuites.com/contact/",
    "detailsSource": "https://www.adriaticosuites.com/frequently-asked-questions/",
    "sourceKind": "Official property",
    "checked": "2026-11-03"
  }
];
