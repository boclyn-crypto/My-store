// Edit products here. photo: a Wikimedia file name, or your own path such as "images/ndop.jpg".
// prices are in FCFA per size, e.g. P.find(p=>p.id=="ndop").prices["1 kg"]=1000 (put such lines after the list). null shows "Ask for price".
const CATS={rice:["Rice","Everyday and special-occasion rice"],wheat:["Wheat","Grain, flour and semolina"],oils:["Cooking oils","Oils for frying, stews and salads"]};
const P=[
["ndop","rice","Ndop rice","Cameroon short grain. Soft, good with stews."],
["thai","rice","Thai long grain","Fragrant and tender. Everyday meals."],
["basmati","rice","Indian basmati","Aromatic, fluffy. Pilau and biryani."],
["whole","wheat","Whole wheat grain","For porridge or home milling."],
["flour","wheat","Wheat flour","For bread, puff-puff and cakes."],
["semolina","wheat","Semolina","For swallow, pasta and desserts."],
["palm","oils","Red palm oil","Traditional soups and sauces."],
["groundnut","oils","Groundnut oil","Frying and stews. Contains peanut."],
["soya","oils","Soybean oil","All-purpose cooking."],
["sunflower","oils","Sunflower oil","Light, for salads and frying."]
].map(([id,cat,name,info])=>({id,cat,name,info,brand:"Your brand",prices:cat=="oils"?{"1 L":null,"5 L":null,"20 L":null}:{"1 kg":null,"5 kg":null,"25 kg":null},photo:{"ndop": "Meshi 001.jpg", "thai": "2014 uncooked Thai jasmine rice.jpg", "basmati": "Basmati Rice 2.jpg", "whole": "Wheatberries.jpg", "flour": "Whole wheat grain flour being scooped.jpg", "semolina": "Sa semolina far.jpg", "palm": "Palm Oil (Red Oil).jpg", "groundnut": "Peanut oil bottle.jpg", "soya": "Soybean Oil (10059604144).jpg", "sunflower": "Bottle 1 liter Sunflower refined oil.jpg"}[id]}));
/* Starting prices, Jan 2027: estimates, check before selling. Order: small, medium, large */
const V={"ndop": [700, 3500, 14500], "thai": [1000, 4500, 18000], "basmati": [2000, 9000, 38000], "whole": [1000, 4500, 20000], "flour": [900, 2800, 11500], "semolina": [1500, 7000, 32000], "palm": [1300, 6000, 23000], "groundnut": [2000, 9500, 36000], "soya": [2000, 9500, 36000], "sunflower": [2000, 9500, 36000]};P.forEach(p=>Object.keys(p.prices).forEach((z,i)=>p.prices[z]=V[p.id][i]));
CATS.fish=["Fresh fish & meat","Fresh and natural fish, meat and chicken for your home, restaurant or event. We choose them with care so your meals are full of natural taste. Sold by the carton only"];
[["mackerel","Fresh fish","42 kg carton","Maquereaux etal.jpg"],["meat","Fresh meat","25 kg carton","Diced meat.JPG"],["chicken","Chicken","34 kg carton","Uncooked chicken legs.jpg"]].forEach(([id,name,size,photo])=>P.push({id,cat:"fish",name,info:"Sold by the carton. Minimum order: one carton.",brand:"Carton sales",prices:{[size]:25000},photo}));
if(typeof module!="undefined")module.exports={P,CATS};
