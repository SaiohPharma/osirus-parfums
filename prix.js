/* Prix verifies a la source. Chaque ligne : [boutique, prix CAD avant taxes, en stock (1 ou 0), lien, date de verification]. */
/* Suivi maison, pour les parfums sans historique public : [date, prix]. */
const SUIVI={"aventus":[["2026/12/26",16.95],["2027/01/01",16.95]],"grandsoir":[["2026/12/26",20.95],["2027/01/01",20.95]],"total":[["2026/12/31",2172],["2027/01/01",2168],["2027/01/02",2168]]};
const PRIX={
"habik":[
["Fragrance Canada",39.95,1,"https://fragrancecanada.ca/fr/products/lattafa-habik-100ml-edp-spray-m","2027/01/02"],
["Alkheyma",60.0,1,"https://alkheyma.com/products/lattafa-habik-for-men-100ml-edp","2027/01/02"],
["La Casa de Parfum",65.0,1,"https://lacasadeparfum.ca/products/lattafa-habik-edp-100ml-men-1","2027/01/02"],
["The Fragrance Shop",44.99,0,"https://www.thefragranceshop.ca/Lattafa-Habik-EDP-(-Le-Male-Essence-Twist-)-For-Him-100-ml-3.4-Fl.-oz.","2027/01/02"],
["FragranceBuy",29.6,0,"https://fragrancebuy.ca/products/lattafahabik-man","2026/12/31"],
["Safa Gifts",50.0,0,"https://www.safagifts.ca/products/lattafa-habik-edp-for-man-100ml","2027/01/02"]],
"confession":[
["Perfume Online",43.95,1,"https://perfumeonline.ca/products/his-confession","2027/01/02"],
["SweetCare",53.04,1,"https://www.sweetcare.com/ca/lattafa-his-confession-eau-de-parfum-p-028902l2?st=01","2027/01/02"],
["Prestige Fragrances",51.88,1,"https://prestigefragrances.ca/products/lattafa-his-confession-100ml-edp","2027/01/02"],
["Fragrance Canada",59.95,0,"https://fragrancecanada.ca/products/lattafa-his-confession-100ml-edp-spray-m","2027/01/02"],
["The Fragrance Shop",47.99,0,"https://www.thefragranceshop.ca/Lattafa-His-Confession-For-Him-100-ml-3.4-Fl.-Oz.","2027/01/02"]],
"sauvage":[
["Perfume Online",167.35,0,"https://perfumeonline.ca/products/dior-sauvage","2027/01/02"],
["Dior",200.0,1,"https://www.dior.com/en_ca/beauty/products/sauvage-eau-de-parfum-Y0785220.html","2027/01/02"],
["FragranceBuy",167.34,0,"https://fragrancebuy.ca/products/sauvageedpedition-man","2026/12/31"],
["Parfum en ligne",167.35,0,"https://parfumenligne.ca/products/dior-sauvage","2027/01/02"]],
"eternal":[
["Parfum en ligne",37.15,1,"https://parfumenligne.ca/products/eternal-oud","2027/01/02"],
["Prestige Fragrances",45.99,1,"https://prestigefragrances.ca/products/lattafa-eternal-oud-100ml-edp","2027/01/02"],
["The Fragrance Shop",42.99,0,"https://www.thefragranceshop.ca/lattafa-eternal-oud-edp-for-him-her-100ml","2027/01/02"],
["FragranceBuy",37.4,0,"https://fragrancebuy.ca/products/lattafaeternaloud-man","2026/12/31"]],
"myslf":[
["Fragrance Canada",159.0,1,"https://fragrancecanada.ca/products/yves-saint-laurent-ysl-myself-edp-spray-w","2027/01/02"],
["The Fragrance Shop",169.99,1,"https://www.thefragranceshop.ca/Yves-Saint-Laurent-MYSLF-EDP-Refillable-For-Him-100-ml-3.3-Fl.-oz.","2027/01/02"],
["YSL Beauté",200,1,"https://www.yslbeauty.ca/en_CA/perfumes/perfumes-for-him/myslf/myslf-eau-de-parfum/WW-51115YSL.html","2026/12/31"],
["FragranceBuy",159,1,"https://fragrancebuy.ca/products/yvessaintlaurentmyslf-man","2026/12/31"]],
"island":[
["Safa Gifts",45.0,1,"https://www.safagifts.ca/products/khadlaj-island-100ml","2027/01/02"],
["Prestige Fragrances",53.99,1,"https://prestigefragrances.ca/products/khadlaj-island-edp-100ml","2027/01/02"],
["The Scent Studio",65.0,1,"https://www.thescentstudio.ca/products/khadlaj-island","2027/01/02"],
["Maximum Fragrance",49.92,0,"https://maximumfragrance.ca/products/khadlaj-island","2026/12/31"]],
"code":[
["Parfum en ligne",123.95,0,"https://parfumenligne.ca/products/armani-code-le-parfum","2027/01/02"],
["FragranceBuy",125,0,"https://fragrancebuy.ca/products/giorgioarmanicodeleparfum-man","2026/12/31"],
["Armani Beauty",195,1,"https://www.armani-beauty.ca/en_CA/fragrances/men-s-fragrances/armani-code-parfum/3614273604895.html","2026/12/31"],
["The Fragrance Shop",134.99,0,"https://www.thefragranceshop.ca/giorgio-armani-armani-code-parfum-refillable-spray-for-him-75ml","2027/01/02"],
["Le Parfumier",179.0,1,"https://leparfumier.com/en/products/armani-code-for-men-parfum","2027/01/02"]],
"dreams":[
["FragranceBuy",46.95,1,"https://fragrancebuy.ca/products/khadlajislanddreams-man","2026/12/31"],
["Prestige Fragrances",55.99,1,"https://prestigefragrances.ca/products/khadlaj-island-dreams-edp-100ml","2027/01/02"],
["Perfume Online",46.75,0,"https://perfumeonline.ca/products/khadlaj-island-dreams","2027/01/02"]],
"lanuit":[
["The Fragrance Shop",149.99,1,"https://www.thefragranceshop.ca/Yves-Saint-Laurent-YSL-La-Nuit-De-L-Homme-EDP-For-Men-EDP-100-ml-3.3-Fl.-oz.","2027/01/02"],
["YSL Beauté",195,1,"https://www.yslbeauty.ca/en_CA/perfumes/perfumes-for-him/la-nuit-de-l-homme/la-nuit-de-l-homme-eau-de-parfum/WW-50356YSL.html","2026/12/31"],
["Fragrance Canada",149.95,0,"https://fragrancecanada.ca/products/yves-saint-laurent-ysl-la-nuit-de-lhomme-eau-de-parfum-edition-100ml-edp-spray-m","2027/01/02"]],
"khamrah":[
["Perfume Online",33.35,1,"https://perfumeonline.ca/products/khamrah-dukhan","2027/01/02"]],
"brun":[
["The Fragrance Shop",49.99,1,"https://www.thefragranceshop.ca/Fragrance-World-French-Avenue-Liquid-Brun-(Althair-Twist)-For-Him-EDP-100-ml-3.4-Fl.-oz.","2027/01/02"],
["Triple Traders",59,1,"https://tripletraders.com/en-ca/products/liquid-brun-eau-de-parfum-by-french-avenue-100-ml-3-4-fl-oz","2026/12/31"],
["Fragrance Canada",69.95,1,"https://fragrancecanada.ca/products/fragrance-world-french-avenue-liquid-brun-edp-spray-m","2027/01/02"]],
"rayhaan":[
["Perfume Online",34.85,0,"https://perfumeonline.ca/products/rayhaan-elixir","2027/01/02"],
["FragranceBuy",36.29,0,"https://fragrancebuy.ca/products/rahyaanelixir-man","2026/12/31"],
["Prestige Fragrances",51.99,1,"https://prestigefragrances.ca/products/rayhaan-elixir-edp-100ml","2027/01/02"]],
"azzi":[
["The Fragrance Shop",129.99,1,"https://www.thefragranceshop.ca/Azzaro-The-most-Wanted-EDP-Intense-For-Him-100ml-3.3oz","2027/01/02"]],
"azzp":[
["Perfume Online",104.95,0,"https://perfumeonline.ca/products/azzaro-most-wanted-parfum","2027/01/02"],
["The Fragrance Shop",119.99,0,"https://www.thefragranceshop.ca/Azzaro-The-Most-Wanted-Parfum-For-Him-100ml-3.3Fl.oz","2027/01/02"],
["Le Parfumier",159.0,1,"https://leparfumier.com/en/products/azzaro-the-most-wanted-for-men-parfum","2027/01/02"]],
"gio":[
["Perfume Online",138.95,0,"https://perfumeonline.ca/products/armani-acqua-di-gio-profondo","2027/01/02"],
["Armani Beauty",190,1,"https://www.armani-beauty.ca/en_CA/fragrances/men-s-fragrances/acqua-di-gio-profondo-eau-de-parfum/3614273953825.html","2026/12/31"]],
"cool":[
["Walmart",53.0,0,"https://www.walmart.ca/en/ip/Davidoff-Cool-Water-Intense-EDP-for-Him-125ml/1XMVMVVQOSUG","2026/12/27"],
["The Fragrance Shop",56.99,1,"https://www.thefragranceshop.ca/Davidoff-Cool-Water-Intense-EDP-For-Him-125-ml-4.2-Fl.-oz.","2027/01/02"]],
"club":[
["Perfume Online",47.95,0,"https://perfumeonline.ca/products/armaf-club-nuit-intense","2027/01/02"],
["Prestige Fragrances",59.99,1,"https://prestigefragrances.ca/products/armaf-club-de-nuit-intense-men-105ml-edt","2027/01/02"],
["Fragrance Canada",44.95,1,"https://fragrancecanada.ca/products/armaf-club-de-nuit-intense-100ml-edt-spray-m","2027/01/02"]],
"legend":[
["Perfume Online",62.45,0,"https://perfumeonline.ca/products/mont-blanc-legend-1","2027/01/02"],
["The Fragrance Shop",69.99,1,"https://www.thefragranceshop.ca/Montblanc-Legend-EDP-For-Him-100-ml","2027/01/02"],
["Fragrance Canada",74.95,0,"https://fragrancecanada.ca/products/mont-blanc-legend-eau-de-parfum-edition-edp-spray-m","2027/01/02"]],
"versace":[
["Fragrance Canada",89.95,1,"https://fragrancecanada.ca/products/versace-pour-homme-100ml-edt-spray-m","2027/01/02"],
["Perfume Online",88.95,1,"https://perfumeonline.ca/products/versace-pour-homme","2027/01/02"]],
"valentino":[
["The Fragrance Shop",144.99,1,"https://www.thefragranceshop.ca/valentino-uomo-born-in-roma-for-him-100ml","2027/01/02"],
["Fragrance Canada",149.0,1,"https://fragrancecanada.ca/products/valentino-uomo-born-in-roma-edt-spray-m","2027/01/02"]],
"prada":[
["FragranceBuy",106.8,1,"https://fragrancebuy.ca/products/pradalunarossaocean-man","2026/12/31"],
["Perfume Online",106.85,0,"https://perfumeonline.ca/products/prada-ocean","2027/01/02"],
["The Fragrance Shop",107.99,0,"https://www.thefragranceshop.ca/prada-luna-rossa-ocean-edt-for-him-100ml","2027/01/02"],
["Fragrance Canada",119.0,0,"https://fragrancecanada.ca/products/prada-luna-rossa-ocean-edt-spray-m","2027/01/02"]],
"aventus":[
["Oil Perfumery",16.95,1,"https://ca.oilperfumery.com/products/creed-aventus","2027/01/02"]],
"grandsoir":[
["Oil Perfumery",20.95,1,"https://ca.oilperfumery.com/products/maison-francis-kurkdjian-grand-soir","2027/01/02"]]
};
