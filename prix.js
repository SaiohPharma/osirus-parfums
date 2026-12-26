/* Prix verifies a la source. Chaque ligne : [boutique, prix CAD avant taxes, en stock (1 ou 0), lien, date de verification]. */
const PRIX={
"habik":[
["Fragrance Canada",39.95,1,"https://fragrancecanada.ca/fr/products/lattafa-habik-100ml-edp-spray-m","2026/12/26"],
["Alkheyma",60.0,1,"https://alkheyma.com/products/lattafa-habik-for-men-100ml-edp","2026/12/26"],
["La Casa de Parfum",65.0,1,"https://lacasadeparfum.ca/products/lattafa-habik-edp-100ml-men-1","2026/12/26"],
["The Fragrance Shop",44.99,0,"https://www.thefragranceshop.ca/Lattafa-Habik-EDP-(-Le-Male-Essence-Twist-)-For-Him-100-ml-3.4-Fl.-oz.","2026/12/26"],
["FragranceBuy",29.6,0,"https://fragrancebuy.ca/products/lattafahabik-man","2026/12/26"],
["Safa Gifts",50.0,0,"https://www.safagifts.ca/products/lattafa-habik-edp-for-man-100ml","2026/12/26"]],
"confession":[
["Perfume Online",43.95,1,"https://perfumeonline.ca/products/his-confession","2026/12/26"],
["SweetCare",47.82,1,"https://www.sweetcare.com/ca/lattafa-his-confession-eau-de-parfum-p-028902l2?st=01","2026/12/26"],
["Prestige Fragrances",51.88,1,"https://prestigefragrances.ca/products/lattafa-his-confession-100ml-edp","2026/12/26"],
["Fragrance Canada",59.95,0,"https://fragrancecanada.ca/products/lattafa-his-confession-100ml-edp-spray-m","2026/12/26"],
["The Fragrance Shop",47.99,0,"https://www.thefragranceshop.ca/Lattafa-His-Confession-For-Him-100-ml-3.4-Fl.-Oz.","2026/12/26"]],
"sauvage":[
["Perfume Online",167.35,0,"https://perfumeonline.ca/products/dior-sauvage","2026/12/26"],
["Dior",200,1,"https://www.dior.com/en_ca/beauty/products/sauvage-eau-de-parfum-Y0785220.html","2026/12/26"],
["FragranceBuy",169,0,"https://fragrancebuy.ca/products/sauvageedpedition-man","2026/10/12"],
["Parfum en ligne",167.35,0,"https://parfumenligne.ca/products/dior-sauvage","2026/12/26"]],
"eternal":[
["Parfum en ligne",37.15,1,"https://parfumenligne.ca/products/eternal-oud","2026/12/26"],
["Prestige Fragrances",45.99,1,"https://prestigefragrances.ca/products/lattafa-eternal-oud-100ml-edp","2026/12/26"],
["The Fragrance Shop",42.99,0,"https://www.thefragranceshop.ca/lattafa-eternal-oud-edp-for-him-her-100ml","2026/12/26"],
["FragranceBuy",37.4,0,"https://fragrancebuy.ca/products/lattafaeternaloud-man","2026/12/26"]],
"myslf":[
["The Fragrance Shop",169.99,1,"https://www.thefragranceshop.ca/Yves-Saint-Laurent-MYSLF-EDP-Refillable-For-Him-100-ml-3.3-Fl.-oz.","2026/12/26"],
["YSL Beauté",200,1,"https://www.yslbeauty.ca/en_CA/perfumes/perfumes-for-him/myslf/myslf-eau-de-parfum/WW-51115YSL.html","2026/12/26"],
["FragranceBuy",159,0,"https://fragrancebuy.ca/products/yvessaintlaurentmyslf-man","2026/12/15"]],
"island":[
["Safa Gifts",45.0,1,"https://www.safagifts.ca/products/khadlaj-island-100ml","2026/12/26"],
["Prestige Fragrances",53.99,1,"https://prestigefragrances.ca/products/khadlaj-island-edp-100ml","2026/12/26"],
["The Scent Studio",65.0,1,"https://www.thescentstudio.ca/products/khadlaj-island","2026/12/26"],
["Maximum Fragrance",49.92,0,"https://maximumfragrance.ca/products/khadlaj-island","2026/12/26"]],
"code":[
["Parfum en ligne",123.95,0,"https://parfumenligne.ca/products/armani-code-le-parfum","2026/12/26"],
["FragranceBuy",125,1,"https://fragrancebuy.ca/products/giorgioarmanicodeleparfum-man","2026/12/22"],
["Armani Beauty",195,1,"https://www.armani-beauty.ca/en_CA/fragrances/men-s-fragrances/armani-code-parfum/3614273604895.html","2026/12/26"],
["The Fragrance Shop",134.99,0,"https://www.thefragranceshop.ca/giorgio-armani-armani-code-parfum-refillable-spray-for-him-75ml","2026/12/26"]],
"dreams":[
["FragranceBuy",46.95,1,"https://fragrancebuy.ca/products/khadlajislanddreams-man","2026/12/26"],
["Prestige Fragrances",55.99,1,"https://prestigefragrances.ca/products/khadlaj-island-dreams-edp-100ml","2026/12/26"],
["Perfume Online",46.75,0,"https://perfumeonline.ca/products/khadlaj-island-dreams","2026/12/26"]],
"lanuit":[
["The Fragrance Shop",149.99,1,"https://www.thefragranceshop.ca/Yves-Saint-Laurent-YSL-La-Nuit-De-L-Homme-EDP-For-Men-EDP-100-ml-3.3-Fl.-oz.","2026/12/26"],
["YSL Beauté",195,1,"https://www.yslbeauty.ca/en_CA/perfumes/perfumes-for-him/la-nuit-de-l-homme/la-nuit-de-l-homme-eau-de-parfum/WW-50356YSL.html","2026/12/26"],
["Fragrance Canada",149.95,0,"https://fragrancecanada.ca/products/yves-saint-laurent-ysl-la-nuit-de-lhomme-eau-de-parfum-edition-100ml-edp-spray-m","2026/12/26"]]
};
