/*
  DÉLICEBON – moteur commun de toutes les pages (démo locale)
  - Les pages HTML viennent des maquettes Google ; ce fichier les rend dynamiques.
  - Chaque page est identifiée par l'attribut data-page de sa balise <body>.
  - L'état (panier, commandes...) est gardé dans window.name entre les pages : rien n'est envoyé ailleurs.
  - Lexique des champs courts d'un plat : id, nom, categorie, prix (FCFA), minutes (préparation), description, epuise, image.
  - Une ligne de commande : id (du plat), nom, prix (unitaire), quantite, note, image.
*/
(function(){
  "use strict";
  var doc=document,CLE_ETAT="DB1:",parametres=new URLSearchParams(location.search);
  // Catégories de la carte : [code, libellé affiché]
  var CATEGORIES=[["m","Morning"],["d","Déjeuner"],["n","Dîner"],["x","Desserts"],["b","Boissons & Eau"]];
  // id, nom, catégorie, prix FCFA, minutes, description, épuisé
  // La carte : une ligne par plat. Pour ajouter un plat, copier une ligne et mettre la photo dans assets/food/.
  var CARTE=[ ["poisson-igname","Poisson braisé, igname et sauce","d",5500,15,"Poisson braisé au feu de bois, igname bouillie et sauce tomate pimentée."], ["attieke-poisson","Attiéké et poisson frit","d",3500,10,"Attiéké tendre, poisson frit, oignons, tomates et piment."], ["alloco","Alloco","d",2500,8,"Bananes plantain mûres frites, dorées et fondantes."], ["porc-oignons","Porc sauté aux oignons","d",4000,12,"Morceaux de porc dorés, sautés avec des oignons."], ["ragout","Ragoût de viande aux petits pois","d",3500,12,"Viande mijotée avec petits pois, carottes et pommes de terre."], ["porc-grille","Porc grillé aux herbes","d",4500,15,"Porc grillé mariné aux herbes, servi avec oignons rouges."], ["epinards","Sauce épinards et pâte","d",3500,12,"Sauce d’épinards pimentée servie avec une pâte."], ["riz-poisson","Riz au poisson","d",5000,18,"Riz parfumé, poisson et légumes."], ["riz-haricots","Riz, haricots et œufs","d",3000,10,"Riz aux haricots, sauce rouge, œufs et poisson."], ["grillade-alloco","Grillade et alloco","n",6500,18,"Grillade de viande aux oignons et poivrons, alloco et sauce."], ["tripes","Sauce tripes","n",3500,12,"Tripes mijotées dans une sauce rouge."], ["sauce-poisson","Sauce poisson et crevettes","n",6000,15,"Poisson et crevettes dans une sauce relevée, avec attiéké."], ["sauce-crabe","Sauce crabe et boules d’igname","n",6500,18,"Crabe et poisson en sauce, servis avec des boules d’igname."], ["crabe-vert","Crabe en sauce verte","n",7000,18,"Crabe, banane et légumes dans une sauce verte."], ["escargots","Escargots sauce tomate","n",5000,15,"Escargots mijotés dans une sauce tomate pimentée."], ["feuille","Sauce feuille","n",3000,15,"Sauce de feuilles pilées au poisson fumé.",1], ["langouste","Langouste grillée","n",12000,20,"Langouste grillée au beurre persillé et citron."], ["spag-crevettes","Spaghettis aux crevettes","n",6000,15,"Spaghettis, crevettes et sauce crémeuse."], ["spag-boulettes","Spaghettis aux boulettes","n",4500,15,"Spaghettis et boulettes de viande en sauce tomate."], ["penne-poulet","Pennes crémeuses au poulet","n",4500,15,"Pennes, poulet grillé et sauce crémeuse."], ["lasagnes","Lasagnes","n",5000,15,"Lasagnes gratinées à la viande."], ["poulet-frites","Poulet frit et frites","n",4000,12,"Poulet croustillant, frites et sauces."], ["escalope","Escalope et pâtes","n",5500,15,"Escalope panée sur pâtes à la crème."], ["steak-frites","Steak, frites et salade","n",6500,15,"Steak tranché, frites et salade fraîche."], ["wrap","Wrap au poulet","n",3000,8,"Poulet grillé, crudités et sauce blanche dans un wrap."], ["crepes-the","Crêpes et thé au lait","m",2000,6,"Crêpes chaudes et thé au lait."], ["avocat-sardines","Avocat, sardines et pain","m",2500,5,"Avocat, sardines, tomates et pain frais."], ["plantain-omelette","Banane plantain et omelette","m",2500,8,"Plantain bouilli, omelette, tomate et avocat."], ["oeufs-bacon","Œufs, bacon et pancakes","m",3500,10,"Deux œufs, bacon grillé et pancakes."], ["sandwich","Sandwich grillé, café et jus","m",3000,6,"Sandwich grillé, café et jus d’orange."], ["omelette-avocat","Omelette au fromage et avocat","m",2500,8,"Omelette fondante au fromage, avocat en tranches."], ["toasts","Toasts, saucisses et œufs brouillés","m",3500,10,"Pain perdu, saucisses grillées et œufs brouillés."], ["croissants-fruits","Croissants, fruits et lait","m",3000,5,"Croissants, fruits frais, orange et lait."], ["croissants-cafe","Croissants, café et jus","m",3000,4,"Croissants, café, jus d’orange et confitures."], ["feuillete","Feuilleté au fromage frais","m",1500,3,"Feuilleté doré glacé, garni de fromage frais."], ["muffin","Muffin au chocolat","m",1000,2,"Muffin moelleux tout chocolat."], ["cannelle","Roulé à la cannelle","m",1500,3,"Brioche roulée à la cannelle, glaçage doux."], ["chaussons","Chaussons salés","m",1000,3,"Chaussons dorés au four."], ["beignets","Beignets","m",1000,4,"Beignets dorés et moelleux."], ["donuts","Donuts glacés","m",2000,2,"Donuts glacés, saveurs variées."], ["crepes-choco","Crêpes roulées au chocolat","m",2500,6,"Crêpes roulées fourrées au chocolat."], ["crepes-fraises","Crêpes fraises et glace","m",3500,8,"Crêpes, fraises, chocolat et boule de glace."], ["gaufre","Gaufre chocolat et fruits","m",3000,8,"Gaufre nappée de chocolat, fraises et banane."], ["glace-cookies","Glace cookies","x",2000,3,"Boules de glace aux morceaux de biscuit."], ["coupe","Coupe glacée chocolat","x",3000,4,"Glaces vanille et chocolat, chantilly et sauce chocolat."], ["mousse","Mousse framboise","x",2500,3,"Mousse légère, chantilly et framboises."], ["brownie","Brownie fondant","x",2000,3,"Brownie au cœur de chocolat fondant."], ["churros","Churros sauce chocolat","x",2500,5,"Churros croustillants et sauce chocolat."], ["caramel","Dessert crémeux au caramel","x",3000,3,"Crème légère, biscuit et filet de caramel."], ["fruits-creme","Salade de fruits à la crème","x",2000,3,"Fruits frais mélangés dans une crème légère."], ["brochettes-fruits","Brochettes de fruits","x",2500,4,"Brochettes de fruits frais de saison."], ["plateau-fruits","Plateau de fruits frais","x",5000,6,"Grand plateau de fruits frais à partager."], ["salade-fruits","Salade de fruits","x",2000,4,"Fraises, ananas, orange, kiwi et baies."], ["limonade","Limonade citron vert et menthe","b",1500,3,"Citron vert, menthe et glaçons."], ["passion","Jus de fruit de la passion","b",1500,3,"Jus frais de fruit de la passion."], ["citronnade","Citronnade à la menthe","b",1500,3,"Citron pressé et menthe fraîche."], ["bissap","Jus de bissap","b",1000,2,"Fleurs d’hibiscus, glaçons et menthe."], ["coco","Eau de coco","b",1500,2,"Eau de coco bien fraîche."], ["mangue","Jus mangue et orange","b",2000,3,"Mangue, orange et morceaux d’ananas."], ["the-glace","Thé glacé à la pêche","b",1500,3,"Thé glacé parfumé à la pêche."], ["eau","Eau minérale","b",500,1,"Eau fraîche."], ["bissap-pichet","Pichet de bissap","b",4000,3,"Pichet de bissap à partager."], ["bissap-glace","Bissap glacé en sachet","b",300,1,"Bissap congelé en sachet."], ["yaourt","Yaourt en sachet","b",500,1,"Yaourt frais en sachet."], ["jus-glace","Jus glacé en sachet","b",300,1,"Jus de fruit congelé en sachet."] ].map(function(a){
    return{
      id:a[0],nom:a[1],categorie:a[2],prix:a[3],minutes:a[4],description:a[5],epuise:!!a[6],image:"assets/food/"+a[0]+".jpg"
    }
  });
  // Retourne le plat de la carte à partir de son identifiant.
  function trouverPlat(id){
    return CARTE.filter(function(m){
      return m.id===id
    })[0]
  }
  // Raccourcis pour chercher un ou plusieurs éléments dans la page.
  function $(s,r){
    return (r||doc).querySelector(s)
  }
  function $$(s,r){
    return Array.prototype.slice.call((r||doc).querySelectorAll(s))
  }
  // Complète un nombre avec des zéros à gauche (ex. 7 -> 0007).
  function completerZeros(n,l){
    n=String(n);
    while(n.length<l)n="0"+n;
    return n
  }
  // Écrit un nombre avec des espaces entre les milliers (ex. 9000 -> 9 000).
  function formaterNombre(n){
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g," ")
  }
  // Écrit un montant en FCFA.
  function formaterPrix(n){
    return formaterNombre(n)+" FCFA"
  }
  // Sépare un numéro par groupes de deux chiffres.
  function formaterTelephone(p){
    return p.replace(/(\d\d)(?=\d)/g,"$1 ")
  }
  // Retourne l'heure au format HH:MM.
  function heureMinute(t){
    var d=new Date(t);
    return completerZeros(d.getHours(),2)+":"+completerZeros(d.getMinutes(),2)
  }
  // Lit l'état sauvegardé (ou crée un état vide : panier à 0, aucune commande).
  function chargerEtat(){
    try{
      if(window.name.indexOf(CLE_ETAT)===0)return JSON.parse(window.name.slice(CLE_ETAT.length))
    }catch(e){}
    return{
      table:"05",telephone:"",mode:"Sur place",categorieActive:"m",articlesPanier:{},pourboire:0,compteur:41,commandes:[],commandeId:null,moyenChoisi:"",messageFlash:""
    }
  }
  // L'état de la démonstration : table, téléphone, panier, pourboire, commandes...
  var etat=chargerEtat();
  function sauvegarderEtat(){
    try{
      window.name=CLE_ETAT+JSON.stringify(etat)
    }catch(e){}
  }
  // Sauvegarde l'état puis ouvre une autre page.
  function allerA(u){
    sauvegarderEtat();
    location.href=u
  }
  // Total des plats du panier, sans pourboire.
  function sousTotal(){
    return Object.keys(etat.articlesPanier).reduce(function(a,k){
      return a+trouverPlat(k).prix*etat.articlesPanier[k].quantite
    },0)
  }
  // Nombre d'articles dans le panier.
  function nombreArticles(){
    return Object.keys(etat.articlesPanier).reduce(function(a,k){
      return a+etat.articlesPanier[k].quantite
    },0)
  }
  // Montant du pourboire choisi.
  function montantPourboire(){
    return Math.round(sousTotal()*etat.pourboire/100)
  }
  // Total à payer = plats + pourboire.
  function totalAPayer(){
    return sousTotal()+montantPourboire()
  }
  // Retourne la commande en cours du client.
  function commandeCourante(){
    return etat.commandes.filter(function(o){
      return o.id===etat.commandeId
    })[0]
  }
  // Crée une commande à partir du panier (statut : attente, nouveau, prep, pret, servi).
  function creerCommande(st,paid,ref){
    etat.compteur++;
    var lines=Object.keys(etat.articlesPanier).map(function(k){
      var d=trouverPlat(k);
      return{
        id:k,nom:d.nom,prix:d.prix,quantite:etat.articlesPanier[k].quantite,note:etat.articlesPanier[k].note||"",image:d.image
      }
    });
    var o={
      id:completerZeros(etat.compteur,4),table:etat.table,mode:etat.mode,telephone:etat.telephone,statut:st,moyen:paid,referencePaiement:ref||"",pourboire:montantPourboire(),total:totalAPayer(),lignes:lines,dureeEstimee:Math.max.apply(null,lines.map(function(l){
        return trouverPlat(l.id).minutes
      })),heureCreation:Date.now(),recu:0,finPreparation:0
    };
    etat.commandes.push(o);
    etat.commandeId=o.id;
    sauvegarderEtat();
    return o
  }
  // Affiche un message bref en haut de l'écran (vert = succès, rouge = erreur).
  function afficherMessage(t,bad){
    var e=doc.createElement("div");
    e.textContent=t;
    e.setAttribute("style","position:fixed;top:76px;left:50%;transform:translateX(-50%);z-index:999;padding:14px 22px;border-radius:99px;font:600 16px system-ui;color:#fff;background:"+(bad?"#c62828":"#2E7D32")+";box-shadow:0 6px 20px #0004");
    doc.body.appendChild(e);
    setTimeout(function(){
      e.remove()
    },2400)
  }
  // Exécute une fonction sans jamais bloquer le reste de la page en cas d'erreur.
  function securiser(f){
    try{
      f()
    }catch(e){
      if(window.console)console.warn("DéliceBon:",e)
    }
  }
  // Liste tous les textes d'une zone de la page.
  function noeudsDeTexte(root){
    var w=doc.createTreeWalker(root||doc.body,NodeFilter.SHOW_TEXT,null),a=[],n;
    while((n=w.nextNode()))a.push(n);
    return a
  }
  // Remplace un texte partout dans la page (utilisé pour remplacer les textes d'exemple des maquettes).
  function remplacerTexte(re,fn,root){
    noeudsDeTexte(root).forEach(function(n){
      var t=n.nodeValue,u=t.replace(re,fn);
      if(u!==t)n.nodeValue=u
    })
  }
  // Remplace les montants d'exemple des maquettes par les vrais montants.
  function remplacerMontants(map,root){
    remplacerTexte(/^\s*(\d{1,3}(?:[\s\u202f\u00a0]\d{3})+)\s*$/,function(m,a){
      var k=a.replace(/[\s\u202f\u00a0]/g," ");
      return map.hasOwnProperty(k)?formaterNombre(map[k]):m
    },root);
    remplacerTexte(/(\d{1,3}(?:[\s\u202f\u00a0]\d{3})*)([\s\u202f\u00a0]*FCFA)/g,function(m,a,b){
      var k=a.replace(/[\s\u202f\u00a0]/g," ");
      return map.hasOwnProperty(k)?formaterNombre(map[k])+b:m
    },root)
  }
  // Trouve un bouton ou un lien d'après son texte.
  function trouverBouton(re,root){
    return $$("button,a",root).filter(function(b){
      return re.test(b.textContent.replace(/\s+/g," "))
    })[0]
  }
  // Branche une action sur le clic d'un bouton.
  function surClic(el,fn){
    if(el)el.addEventListener("click",function(e){
      e.preventDefault();
      securiser(function(){
        fn(e)
      })
    })
  }
  // Écrit une valeur dans l'élément qui suit un libellé (ex. « Sous-total »).
  function definirApres(re,val){
    var n=noeudsDeTexte().filter(function(x){
      return re.test(x.nodeValue)
    })[0];
    if(!n)return;
    var e=n.parentNode,s=e.nextElementSibling||(e.parentNode&&e.parentNode.nextElementSibling);
    if(s)s.textContent=val
  }
  // Message « Un serveur arrive » (bouton Appeler un serveur).
  function appelerServeur(){
    afficherMessage("Un serveur arrive à la table "+etat.table)
  }
  // Remplit une ligne de commande (nom, prix, quantité, précision, photo) à partir d'un modèle de la maquette.
  function remplirLigne(r,l){
    noeudsDeTexte(r).forEach(function(n){
      var t=n.nodeValue,s=t.trim();
      if(!s)return;
      if(/Attiéké poisson braisé/i.test(s)){
        n.nodeValue=l.nom;
        return
      }
      if(/FCFA/.test(s)){
        var i=0,unit=/P\.U\.|\/\s*(u|portion|verre)\b|u\.\)/.test(s);
        n.nodeValue=t.replace(/(\d{1,3}(?:[\s\u202f\u00a0]\d{3})*)([\s\u202f\u00a0]*FCFA)/g,function(m,a,b){
          i++;
          var v=(unit||i>1)?l.prix:l.prix*l.quantite;
          return formaterNombre(v)+b
        });
        return
      }
      if(/^\d+\s*[×x]$/.test(s)){
        n.nodeValue=l.quantite+"×";
        return
      }
      if(/Précision\s*:/.test(s)){
        if(l.note)n.nodeValue="Précision : "+l.note;
        else if(n.parentNode)n.parentNode.style.display="none";
        return
      }
      if(/Portion standard|Sans piment/.test(s)){
        n.nodeValue=l.note||"Portion standard"
      }
    });
    $$("img",r).forEach(function(im){
      im.src=l.image;
      im.alt=l.nom
    })
  }
  // Repère la liste des lignes de commande dans la maquette pour la recopier.
  function trouverLignes(){
    var n=noeudsDeTexte().filter(function(x){
      return /Attiéké poisson braisé/i.test(x.nodeValue)
    })[0];
    if(!n)return null;
    var e=n.parentNode;
    while(e&&e.parentNode&&e!==doc.body){
      var p=e.parentNode,s=Array.prototype.filter.call(p.children,function(c){
        return c!==e&&c.tagName===e.tagName&&/Jus de|bissap/i.test(c.textContent)
      })[0];
      if(s)return{
        box:p,tpl:e.cloneNode(true)
      };
      e=p
    }
    return null
  }
  // Reconstruit la liste des lignes de commande avec les vrais plats.
  function construireLignes(rows,lines,apresChaqueLigne){
    if(!rows)return;
    Array.prototype.slice.call(rows.box.children).forEach(function(c){
      if(/FCFA/.test(c.textContent))c.remove()
    });
    lines.forEach(function(l){
      var c=rows.tpl.cloneNode(true);
      remplirLigne(c,l);
      if(apresChaqueLigne)apresChaqueLigne(c,l);
      rows.box.appendChild(c)
    })
  }
  // Réglages communs à toutes les pages : numéro de table, drapeau, numéro de bon, styles.
  function initialiserCommun(){
    // Si le lien contient ?table=NN (QR code d'une table), on retient ce numéro de table.
    var tableLien=parametres.get("table");
    if(tableLien&&/^\d{1,2}$/.test(tableLien)){
      etat.table=completerZeros(tableLien,2)
    }
    // Sécurité : si une photo ne se charge pas (dossier assets absent), on affiche une assiette à la place.
    doc.addEventListener("error",function(e){
      var im=e.target;
      if(im&&im.tagName==="IMG"&&!im.getAttribute("data-secours")){
        im.setAttribute("data-secours","1");
        im.src="data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='400' height='300' fill='#FFE8DC'/><text x='200' y='175' font-size='90' text-anchor='middle'>🍽️</text></svg>")
      }
    },true);
    remplacerTexte(/Table 0\d/g,"Table "+etat.table);
    var cu=commandeCourante();
    remplacerTexte(/#0042|#DB-4092/g,"#"+(cu?cu.id:completerZeros(etat.compteur+1,4)));
    remplacerTexte(/\(Paul B\. - 0042\)/g,"(Bon n° "+(cu?cu.id:completerZeros(etat.compteur+1,4))+")");
    remplacerTexte(/Paul B\./g,function(m,off,str){
      return/^\s*$/.test(str.slice(0,off))?"Votre serveur":"votre serveur"
    });
    remplacerTexte(/🇨🇲/g,"🇨🇮");
    remplacerTexte(/\+237/g,"+225");
    var o=commandeCourante();
    if(o)remplacerTexte(/(Bon n°\s?|Bon |Session #|n° )0042/g,function(m,a){
      return a+o.id
    });
    var st=doc.createElement("style");
    st.textContent="[data-on='1']{background:#B4501E!important;color:#fff!important;border-color:#B4501E!important}.dc-logo{max-width:100%;height:auto}#dc-top{display:flex;align-items:center;gap:12px;padding:8px 16px;background:#fff;border-bottom:1px solid #ead9cf;position:sticky;top:0;z-index:50;font-family:system-ui,sans-serif}#dc-top img{height:48px;width:auto}#dc-top .sp{margin-left:auto}#dc-top b{background:#ffdbcd;color:#360f00;padding:6px 14px;border-radius:99px}#dc-top button,#dc-top a{min-height:44px;padding:0 16px;border-radius:12px;border:2px solid #B4501E;background:#fff;color:#B4501E;font:700 15px system-ui;display:inline-flex;align-items:center;text-decoration:none;cursor:pointer}";
    doc.head.appendChild(st)
  }
  // Barre du haut des écrans client : logo, table, appel du serveur, accès cuisine.
  function creerBarreHaute(){
    var d=doc.createElement("div");
    d.id="dc-top";
    d.innerHTML='<img src="assets/logo.png" alt="DéliceChef"><b>Table '+etat.table+'</b><span class="sp"></span><button type="button" id="dc-call">🔔 Appeler un serveur</button><a href="cuisine.html" title="Écran cuisine (démo)">👨‍🍳 Cuisine</a>';
    doc.body.insertBefore(d,doc.body.firstChild);
    surClic($("#dc-call"),appelerServeur)
  }
  // Boutons « Retour » et « Continuer » communs à plusieurs pages.
  function brancherLiensNavigation(){
    [[/Retour au menu|Continuer ma commande/,"menu.html"],[/Retour au panier/,"panier.html"],[/Changer de moyen de paiement/,"paiement.html"]].forEach(function(p){
      surClic(trouverBouton(p[0]),function(){
        allerA(p[1])
      })
    });
    $$("button,a").forEach(function(b){
      if(/call_bell|Appeler un serveur|Besoin d.aide/i.test(b.textContent)&&b.id!=="dc-call"&&!b.getAttribute("data-w")){
        b.setAttribute("data-w","1");
        surClic(b,appelerServeur)
      }
    })
  }
  // Une fonction par page : elle est appelée automatiquement selon data-page.
  var pages={};
  // PAGE 1 – Connexion de la tablette (code serveur de démonstration : 1234).
  pages.connexion=function(){
    var t=$("#table-identifier"),p=$("#staff-password");
    if(t)t.value="Table "+etat.table;
    $$("#quick-tables button").forEach(function(b){
      surClic(b,function(){
        var m=b.textContent.match(/\d+/);
        if(m){
          etat.table=completerZeros(m[0],2);
          if(t)t.value="Table "+etat.table
        }
      })
    });
    function ok(){
      if(!p||p.value!=="1234"){
        afficherMessage("Code incorrect. Code de démonstration : 1234",true);
        return
      }
      var m=t&&t.value.match(/\d+/);
      if(m)etat.table=completerZeros(m[0],2);
      allerA("accueil.html")
    }
    surClic($("#btn-submit"),ok);
    var f=$("form");
    if(f)f.addEventListener("submit",function(e){
      e.preventDefault();
      securiser(ok)
    });
    surClic($("#visibility-toggle"),function(){
      if(p)p.type=p.type==="password"?"text":"password";
      var i=$("#visibility-icon");
      if(i)i.textContent=p&&p.type==="text"?"visibility_off":"visibility"
    })
  };
  // PAGE 2 – Accueil : choix Sur place / À emporter et numéro de téléphone (+225, 10 chiffres).
  pages.accueil=function(){
    var a=$("#mode-sur-place"),b=$("#mode-emporter"),selA=true;
    function setMode(m){
      var wantA=m==="Sur place";
      etat.mode=m;
      if(!a||!b||wantA===selA)return;
      var ca=a.className,cb=b.className;
      a.className=cb;
      b.className=ca;
      var ia=a.firstElementChild,ib=b.firstElementChild;
      if(ia&&ib){
        var x=ia.className;
        ia.className=ib.className;
        ib.className=x
      }
      var ic=$$("span",wantA?b:a).filter(function(s){
        return s.textContent.trim()==="check_circle"
      })[0],row=$$("span",wantA?a:b).filter(function(s){
        return /^(Sur place|À emporter)$/.test(s.textContent.trim())
      })[0];
      if(ic&&row&&row.parentNode)row.parentNode.appendChild(ic);
      selA=wantA
    }
    surClic(a,function(){
      setMode("Sur place")
    });
    surClic(b,function(){
      setMode("À emporter")
    });
    if(etat.mode==="À emporter")setMode("À emporter");
    var ph=etat.telephone||"",disp=$("#phone-display");
    function show(){
      if(disp)disp.textContent=ph?formaterTelephone(ph):"__ __ __ __ __"
    }
    show();
    $$("button").forEach(function(k){
      var t=k.textContent.trim();
      if(/^\d$/.test(t))surClic(k,function(){
        if(ph.length<10){
          ph+=t;
          show()
        }
      });
      else if(t==="C")surClic(k,function(){
        ph="";
        show()
      });
      else if(t==="backspace")surClic(k,function(){
        ph=ph.slice(0,-1);
        show()
      })
    });
    surClic(trouverBouton(/Continuer en invité/),function(){
      etat.telephone="";
      allerA("menu.html")
    });
    surClic($("#btn-start-order"),function(){
      if(ph&&ph.length!==10){
        afficherMessage("Un numéro ivoirien comporte 10 chiffres",true);
        return
      }
      etat.telephone=ph;
      allerA("menu.html")
    })
  };
  // PAGE 3 – La carte : onglets par catégorie, recherche, plat du jour, panier en bas.
  pages.menu=function(){
    var categorieChoisie=etat.categorieActive||"m",qs="";
    var h3=$$("h3").filter(function(x){
      return /Populaires/.test(x.textContent)
    })[0],head=h3&&h3.parentNode,grid=head&&head.nextElementSibling,kids=grid?Array.prototype.slice.call(grid.children):[],tA=kids[0]&&kids[0].cloneNode(true),tO=kids[4]&&kids[4].cloneNode(true);
    var tabs=$$("button").filter(function(b){
      return /^(bakery_dining|restaurant|dinner_dining|water_drop)?\s*(Morning|Déjeuner|Dîner|Boissons)/.test(b.textContent.trim())&&!b.closest("#dc-top")
    });
    if(tabs.length===4){
      var dess=tabs[3].cloneNode(true);
      tabs[3].parentNode.insertBefore(dess,tabs[3]);
      tabs.splice(3,0,dess);
      noeudsDeTexte(dess).forEach(function(n){
        var s=n.nodeValue.trim();
        if(s==="water_drop")n.nodeValue="icecream";
        else if(/Boissons/.test(s))n.nodeValue="Desserts"
      })
    }
    var cs=tabs.map(function(t){
      return t.className
    }),sel,un;
    tabs.forEach(function(t,i){
      if(cs.filter(function(c){
        return c===t.className
      }).length===1&&!sel)sel=t.className;
      else if(!un)un=t.className
    });
    function paintTabs(){
      tabs.forEach(function(t,i){
        t.className=CATEGORIES[i]&&CATEGORIES[i][0]===categorieChoisie?(sel||t.className):(un||t.className)
      })
    }
    function draw(){
      if(!grid||!tA)return;
      var l=CARTE.filter(function(m){
        return m.categorie===categorieChoisie&&(!qs||m.nom.toLowerCase().indexOf(qs)>=0)
      });
      grid.innerHTML="";
      l.forEach(function(m){
        var c=(m.epuise&&tO?tO:tA).cloneNode(true);
        var im=$("img",c);
        if(im){
          im.src=m.image;
          im.alt=m.nom
        }
        var h=$("h4",c);
        if(h)h.textContent=m.nom;
        var p=$("p",c);
        if(p)p.textContent=m.description;
        noeudsDeTexte(c).forEach(function(n){
          if(/FCFA/.test(n.nodeValue))n.nodeValue=formaterPrix(m.prix)
        });
        if(!m.epuise){
          c.style.cursor="pointer";
          var b=$("button",c);
          if(b)b.type="button";
          c.addEventListener("click",function(){
            allerA("plat.html?id="+m.id)
          })
        }
        grid.appendChild(c)
      });
      if(!l.length)grid.innerHTML='<p style="padding:24px;font:600 18px system-ui">Aucun plat trouvé.</p>';
      if(h3)h3.textContent=CATEGORIES.filter(function(c){
        return c[0]===categorieChoisie
      })[0][1];
      var sp=head&&$("span",head);
      if(sp)sp.textContent=l.filter(function(m){
        return!m.epuise
      }).length+" plats disponibles"
    }
    tabs.forEach(function(t,i){
      surClic(t,function(){
        categorieChoisie=CATEGORIES[i][0];
        etat.categorieActive=categorieChoisie;
        paintTabs();
        draw()
      })
    });
    paintTabs();
    draw();
    var si=$$("input").filter(function(i){
      return!i.closest("#dc-top")
    })[0];
    if(si){
      si.placeholder="Rechercher un plat";
      si.addEventListener("input",function(){
        qs=si.value.trim().toLowerCase();
        draw()
      })
    }
    var hero=trouverPlat("poisson-igname"),hi=$("main img");
    if(hi&&!hi.closest("[class*=grid]")){
      hi.src=hero.image
    }
    remplacerTexte(/Plat du jour : .*/,"Plat du jour : "+hero.nom);
    remplacerTexte(/Mijoté Ancestral/,"Plat du jour");
    remplacerTexte(/Temps estimé : \d+ min/,"Temps estimé : "+hero.minutes+" min");
    $$("p").forEach(function(p){
      if(/Mijoté traditionnel/.test(p.textContent))p.textContent=hero.description
    });
    remplacerMontants({
      "4 500":hero.prix
    });
    surClic(trouverBouton(/Ajouter au panier/),function(){
      allerA("plat.html?id="+hero.id)
    });
    var lp=$("#label-panier"),tp=$("#total-panier");
    if(lp)lp.textContent="Panier ("+nombreArticles()+")";
    if(tp)tp.textContent=formaterPrix(sousTotal());
    var pb=lp&&lp.closest("button");
    surClic(pb,function(){
      allerA("panier.html")
    });
    surClic($("#btn-serveur"),appelerServeur);
    var tn=$("#toast-notif");
    if(tn)tn.style.display="none";
    if(etat.messageFlash){
      afficherMessage(etat.messageFlash);
      etat.messageFlash="";
      sauvegarderEtat()
    }
  };
  // PAGE 4 – Fiche d'un plat : quantité, précisions, ajout au panier.
  pages.plat=function(){
    var d=trouverPlat(parametres.get("id"))||CARTE[0],q=1,m=$("main");
    var im=$("main img");
    if(im){
      im.src=d.image;
      im.alt=d.nom
    }
    var h=$("h1");
    if(h)h.textContent=d.nom;
    var pp=h&&$("h1").parentNode.querySelector("p");
    if(pp)pp.textContent=d.description;
    remplacerTexte(/^\s*3 500\s*$/,formaterNombre(d.prix));
    remplacerTexte(/Moyen : \d+ min/,"Moyen : "+d.minutes+" min");
    remplacerTexte(/Attiéké poisson braisé/g,d.nom);
    remplacerTexte(/Grillades & Spécialités/,CATEGORIES.filter(function(c){
      return c[0]===d.categorie
    })[0][1]);
    var tq=$("#qty-display"),tt=$("#total-price-display");
    function upd(){
      if(tq)tq.textContent=q;
      if(tt)tt.textContent=formaterPrix(d.prix*q)
    }
    upd();
    surClic($("#btn-minus"),function(){
      q=Math.max(1,q-1);
      upd()
    });
    surClic($("#btn-plus"),function(){
      q++;
      upd()
    });
    $$("#modifier-chips button").forEach(function(c){
      c.type="button";
      surClic(c,function(){
        c.setAttribute("data-on",c.getAttribute("data-on")==="1"?"0":"1")
      })
    });
    surClic($("#btn-submit-order"),function(){
      var n=$$("#modifier-chips button").filter(function(c){
        return c.getAttribute("data-on")==="1"
      }).map(function(c){
        return c.textContent.replace(/\s+/g," ").trim()
      });
      var kn=$("#kitchen-notes");
      if(kn&&kn.value.trim())n.push(kn.value.trim());
      var c=etat.articlesPanier[d.id];
      if(c){
        c.quantite+=q;
        c.note=[c.note].concat(n).filter(Boolean).join(", ")
      }else etat.articlesPanier[d.id]={
        quantite:q,note:n.join(", ")
      };
      etat.messageFlash="Ajouté au panier";
      allerA("menu.html")
    });
    brancherLiensNavigation()
  };
  // PAGE 5 – Panier : modifier les quantités, supprimer, choisir le pourboire, voir le total.
  pages.panier=function(){
    var rows=trouverLignes(),keys=Object.keys(etat.articlesPanier);
    function lines(){
      return keys.filter(function(k){
        return etat.articlesPanier[k]
      }).map(function(k){
        var d=trouverPlat(k);
        return{
          id:k,nom:d.nom,prix:d.prix,quantite:etat.articlesPanier[k].quantite,note:etat.articlesPanier[k].note,image:d.image
        }
      })
    }
    function draw(){
      keys=Object.keys(etat.articlesPanier);
      var L=lines(),n=nombreArticles(),h=$("h1");
      if(h)h.textContent=n?"Votre panier ("+n+" article"+(n>1?"s":"")+")":"Votre panier est vide";
      construireLignes(rows,L,function(c,l){
        var sp=$$("span",c).filter(function(s){
          return /^\d+$/.test(s.textContent.trim())
        })[0];
        if(sp)sp.textContent=l.quantite;
        var b=$$("button",c);
        surClic(b[0],function(){
          etat.articlesPanier[l.id].quantite--;
          if(etat.articlesPanier[l.id].quantite<1)delete etat.articlesPanier[l.id];
          sauvegarderEtat();
          draw()
        });
        surClic(b[1],function(){
          etat.articlesPanier[l.id].quantite++;
          sauvegarderEtat();
          draw()
        });
        surClic(b[2],function(){
          delete etat.articlesPanier[l.id];
          sauvegarderEtat();
          draw()
        })
      });
      definirApres(/^Sous-total/,formaterPrix(sousTotal()));
      remplacerTexte(/Sous-total \(\d+ portions?\)/,"Sous-total ("+n+" portion"+(n>1?"s":"")+")");
      remplacerTexte(/\d+ articles?/g,n+" article"+(n>1?"s":""));
      var te=$("#summary-tip-text");
      if(te)te.textContent=formaterPrix(montantPourboire());
      var to=$("#summary-total-amount");
      if(to)to.textContent=formaterPrix(totalAPayer());
      $$("#tip-chips button").forEach(function(c,i){
        var p=[0,5,10][i];
        if(p===undefined)return;
        c.setAttribute("data-on",etat.pourboire===p?"1":"0");
        var s=$$("span",c)[1];
        if(s&&p)s.textContent="+"+formaterPrix(Math.round(sousTotal()*p/100))
      })
    }
    var tc=$$("#tip-chips button");
    if(tc[3])tc[3].style.display="none";
    tc.forEach(function(c,i){
      c.type="button";
      surClic(c,function(){
        etat.pourboire=[0,5,10][i]||0;
        sauvegarderEtat();
        draw()
      })
    });
    draw();
    surClic(trouverBouton(/Passer au paiement|Payer|Valider la commande|Confirmer/),function(){
      if(!nombreArticles()){
        afficherMessage("Votre panier est vide",true);
        return
      }
      allerA("paiement.html")
    });
    brancherLiensNavigation()
  };
  // PAGE 6 – Choix du moyen de paiement (virtuel ou espèces).
  pages.paiement=function(){
    var n=nombreArticles();
    remplacerMontants({
      "9 000":totalAPayer()
    });
    remplacerTexte(/\d+ articles?( enregistrés?)?/g,function(m,a){
      return n+" article"+(n>1?"s":"")+(a?" enregistrés":"")
    });
    remplacerTexte(/1x Poulet Braisé DG.*/,Object.keys(etat.articlesPanier).map(function(k){
      return etat.articlesPanier[k].quantite+"x "+trouverPlat(k).nom
    }).join(", "));
    var names=["Wave","Orange Money","MTN MoMo","Carte bancaire"];
    $$("#digital-payment-grid button").forEach(function(b,i){
      surClic(b,function(){
        if(!nombreArticles()){
          afficherMessage("Votre panier est vide",true);
          return
        }
        etat.moyenChoisi=names[i]||"Wave";
        allerA("reference.html")
      })
    });
    var cash=$$("button.group").filter(function(b){
      return!b.closest("#digital-payment-grid")
    })[0];
    surClic(cash,function(){
      if(!nombreArticles()){
        afficherMessage("Votre panier est vide",true);
        return
      }
      creerCommande("attente","Espèces");
      allerA("attente-especes.html")
    });
    var cf=$("#confirm-payment-btn");
    if(cf)cf.style.display="none";
    brancherLiensNavigation()
  };
  // PAGE 7 – Paiement virtuel : saisie de la référence (simulée, 6 caractères minimum).
  pages.reference=function(){
    var m=etat.moyenChoisi||"Wave",pre={
      Wave:"WV-","Orange Money":"OM-","MTN MoMo":"MM-","Carte bancaire":"CB-"
    }[m]||"",inp=$("#reference-input");
    if(m!=="Wave")remplacerTexte(/Wave/g,m);
    remplacerMontants({
      "9 000":totalAPayer()
    });
    if(inp){
      inp.value="";
      inp.removeAttribute("readonly")
    }
    function err(on1){
      var n=noeudsDeTexte().filter(function(x){
        return /Référence invalide/.test(x.nodeValue)
      })[0],e=n&&n.parentNode;
      for(var i=0;e&&i<3;i++,e=e.parentNode)if(e.classList&&e.classList.contains("hidden")){
        e.classList.toggle("hidden",!on1);
        break
      }
      if(on1)afficherMessage("Référence invalide, réessayez",true)
    }
    $$(".keypad-key").forEach(function(k){
      k.type="button";
      surClic(k,function(){
        if(inp)inp.value+=k.textContent.trim();
        err(false)
      })
    });
    surClic($("#btn-prefix"),function(){
      if(inp)inp.value=pre
    });
    surClic($("#btn-delete"),function(){
      if(inp)inp.value=inp.value.slice(0,-1)
    });
    surClic($("#btn-reset"),function(){
      if(inp)inp.value=""
    });
    surClic($("#clear-btn"),function(){
      if(inp)inp.value=""
    });
    surClic(trouverBouton(/^\s*(\w+\s)?Valider|Confirmer le paiement/),function(){
      var v=inp?inp.value.trim():"";
      if(v.length<6){
        err(true);
        return
      }
      if(!nombreArticles()){
        allerA("panier.html");
        return
      }
      creerCommande("nouveau",m,v);
      allerA("suivi.html")
    });
    brancherLiensNavigation()
  };
  // PAGE 8 – Paiement en espèces : le bon attend l'encaissement par le serveur.
  pages.attente=function(){
    var o=commandeCourante();
    if(!o){
      allerA("panier.html");
      return
    }
    var rows=trouverLignes();
    remplacerMontants({
      "9 000":o.total,"7 000":o.total
    });
    construireLignes(rows,o.lignes);
    remplacerTexte(/\d+ articles?/g,o.lignes.length+" article"+(o.lignes.length>1?"s":""));
    remplacerTexte(/Transmis à \d\d:\d\d/,"Transmis à "+heureMinute(o.heureCreation));
    surClic($("#call-bell-btn"),appelerServeur);
    surClic($("#cancel-request-btn"),function(){
      etat.commandes=etat.commandes.filter(function(x){
        return x.id!==o.id
      });
      etat.compteur--;
      etat.commandeId=null;
      allerA("paiement.html")
    });
    var b=$("#cancel-request-btn");
    if(b&&b.parentNode){
      var a=doc.createElement("a");
      a.href="encaissement.html";
      a.textContent="Démo : ouvrir l’écran du serveur →";
      a.setAttribute("style","display:block;margin-top:14px;text-align:center;font:700 15px system-ui;color:#B4501E");
      b.parentNode.appendChild(a)
    }
    brancherLiensNavigation()
  };
  // PAGE 9 – Écran du serveur : montant reçu, monnaie à rendre, code unique (démo : 1234).
  pages.encaissement=function(){
    var o=commandeCourante();
    if(!o){
      allerA("panier.html");
      return
    }
    var due=o.total,rec=0,pin="",rows=trouverLignes();
    remplacerMontants({
      "9 000":due,"7 000":due,"10 000":due
    });
    construireLignes(rows,o.lignes);
    remplacerTexte(/\d+ articles?/g,o.lignes.length+" article"+(o.lignes.length>1?"s":""));
    remplacerTexte(/Session #0042.*/,"Bon n° "+o.id+" • "+o.mode);
    var re=$("#display-received"),ch=$("#display-change");
    function money(){
      if(re)re.textContent=formaterNombre(rec);
      if(ch)ch.textContent=formaterNombre(Math.max(0,rec-due));
      remplacerTexte(/Rendre 1 billet de 1 000 FCFA|Rendre .*FCFA$/,rec>due?"Rendre "+formaterPrix(rec-due):"Aucune monnaie à rendre")
    }
    var opts=[due,Math.ceil((due+1)/1000)*1000,Math.ceil((due+1)/5000)*5000,Math.ceil((due+1)/10000)*10000].filter(function(v,i,a){
      return a.indexOf(v)===i
    }).slice(0,4);
    $$(".cash-btn").forEach(function(b,i){
      if(opts[i]===undefined){
        b.style.display="none";
        return
      }
      b.type="button";
      var sp=$$("span",b);
      if(sp[0])sp[0].textContent=formaterNombre(opts[i]);
      if(sp[1])sp[1].textContent=i===0?"Appoint":"Billet";
      surClic(b,function(){
        rec=opts[i];
        money()
      })
    });
    money();
    function dots(){
      for(var i=1;i<=4;i++){
        var d=$("#dot-"+i);
        if(d)d.className=i<=pin.length?"w-4 h-4 rounded-full bg-primary transition-all scale-110":"w-4 h-4 rounded-full bg-outline-variant transition-all"
      }
    }
    dots();
    $$("button").forEach(function(k){
      var t=k.textContent.trim();
      if(/^\d$/.test(t)&&!k.classList.contains("cash-btn"))surClic(k,function(){
        if(pin.length<4){
          pin+=t;
          dots()
        }
      });
      else if(t==="C")surClic(k,function(){
        pin="";
        dots()
      });
      else if(/^backspace$/.test(t))surClic(k,function(){
        pin=pin.slice(0,-1);
        dots()
      })
    });
    surClic(trouverBouton(/Confirmer le paiement/),function(){
      if(rec<due){
        afficherMessage("Montant reçu insuffisant",true);
        return
      }
      if(pin!=="1234"){
        afficherMessage("Code serveur incorrect (démo : 1234)",true);
        return
      }
      o.statut="nouveau";
      o.moyen="Espèces";
      o.recu=rec;
      allerA("suivi.html")
    });
    surClic(trouverBouton(/Annuler l.encaissement/),function(){
      allerA("attente-especes.html")
    });
    brancherLiensNavigation()
  };
  // PAGE 10 – Suivi de la commande avec compte à rebours (accéléré pour la démonstration).
  pages.suivi=function(){
    var o=commandeCourante();
    if(!o){
      allerA("menu.html");
      return
    }
    var rows=trouverLignes(),paid=o.moyen==="Espèces"?"Payé en espèces":"Payé par "+o.moyen;
    remplacerMontants({
      "9 000":o.total,"7 000":o.total
    });
    construireLignes(rows,o.lignes);
    remplacerTexte(/\d+ articles?/g,o.lignes.length+" article"+(o.lignes.length>1?"s":""));
    remplacerTexte(/Règlement .*/,"Règlement : "+paid+(o.moyen==="Espèces"&&o.recu>o.total?" • rendu "+formaterPrix(o.recu-o.total):""));
    remplacerTexte(/\d\d:\d\d(?= • Pris)/,heureMinute(o.heureCreation));
    remplacerTexte(/Ticket #DB-\d+/,"Ticket #"+o.id);
    remplacerTexte(/Préparer ensemble.*/,o.lignes.filter(function(l){
      return l.note
    }).map(function(l){
      return l.nom+" : "+l.note
    }).join(" ; ")||"Aucune consigne particulière.");
    var ct=$("#countdown-text"),cc=$("#countdown-circle");
    function tick(){
      var r=o.statut==="prep"?Math.max(0,Math.ceil((o.finPreparation-Date.now())/1000)):o.statut==="nouveau"?o.dureeEstimee*6:0,pr=o.statut==="prep"?r/(o.dureeEstimee*6):o.statut==="nouveau"?1:0;
      if(ct)ct.textContent=o.statut==="pret"||o.statut==="servi"?"Prêt !":completerZeros(Math.floor(r/60),2)+":"+completerZeros(r%60,2);
      if(cc)cc.style.strokeDashoffset=596*(1-pr);
      if(o.statut==="prep"&&r===0){
        o.statut="pret";
        sauvegarderEtat()
      }
    }
    tick();
    setInterval(function(){
      securiser(tick)
    },1000);
    if(ct&&ct.parentNode&&ct.parentNode.parentNode){
      var n=doc.createElement("p");
      n.setAttribute("style","text-align:center;font:600 14px system-ui;color:#7a6a60;margin-top:8px");
      n.textContent=o.statut==="nouveau"?"En attente de la cuisine · compte à rebours accéléré pour la démonstration":"Compte à rebours accéléré pour la démonstration";
      ct.parentNode.parentNode.appendChild(n)
    }
    surClic($("#btn-call-waiter"),appelerServeur);
    surClic($("#btn-quick-service"),appelerServeur);
    surClic($("#btn-view-ticket"),function(){
      allerA("recu.html")
    });
    var t=$("#service-toast");
    if(t)t.style.display="none";
    brancherLiensNavigation()
  };
  // PAGE 11 – Reçu numérique, impression ou enregistrement en PDF.
  pages.recu=function(){
    var o=commandeCourante();
    if(!o){
      allerA("menu.html");
      return
    }
    var rows=trouverLignes(),d=new Date(o.heureCreation),ds=completerZeros(d.getDate(),2)+"/"+completerZeros(d.getMonth()+1,2)+"/"+d.getFullYear(),cash=o.moyen==="Espèces",rc=cash?o.recu:o.total;
    remplacerMontants({
      "9 000":o.total,"10 000":rc,"1 000":rc-o.total
    });
    construireLignes(rows,o.lignes);
    if(rows){
      var tr=doc.createElement("div");
      tr.setAttribute("style","display:flex;justify-content:space-between;font:800 20px system-ui;padding:14px 4px;border-top:2px dashed #b9a79a");
      tr.innerHTML="<span>"+(o.pourboire?"TOTAL (pourboire "+formaterPrix(o.pourboire)+" inclus)":"TOTAL")+"</span><span>"+formaterPrix(o.total)+"</span>";
      rows.box.appendChild(tr)
    }
    remplacerTexte(/\d\d\/\d\d\/\d{4} à \d\d:\d\d:\d\d/,ds+" à "+heureMinute(o.heureCreation)+":"+completerZeros(d.getSeconds(),2));
    remplacerTexte(/\d\d\/\d\d\/\d{4} — \d\d:\d\d/,ds+" — "+heureMinute(o.heureCreation));
    remplacerTexte(/Table \d+ — Encaissée/,"Table "+o.table+" — Encaissée");
    if(!cash){
      remplacerTexte(/Espèces/g,o.moyen)
    }
    remplacerTexte(/Envoyé par SMS au .*/,o.telephone?"Envoyé par SMS au +225 "+formaterTelephone(o.telephone)+" (simulé)":"Reçu disponible sur cet écran");
    surClic($("#btn-complete-order"),function(){
      allerA("evaluation.html")
    });
    surClic($("#btn-print-receipt"),function(){
      window.print()
    });
    surClic($("#btn-save-pdf"),function(){
      window.print()
    });
    surClic($("#btn-resend-receipt"),function(){
      afficherMessage(o.telephone?"Reçu renvoyé au +225 "+formaterTelephone(o.telephone):"Aucun numéro enregistré",!o.telephone)
    });
    var f=$("#action-feedback");
    if(f)f.style.display="none";
    brancherLiensNavigation()
  };
  // PAGE 12 – Notation en étoiles puis retour à l'accueil pour le client suivant.
  pages.evaluation=function(){
    var secs=10,ce=$("#countdown-seconds");
    $$("[data-rating-group]").forEach(function(g){
      var bs=$$("button[data-star]",g);
      function paint(v){
        bs.forEach(function(b){
          var on1=+b.getAttribute("data-star")<=v,ic=$(".material-symbols-outlined",b);
          b.classList.toggle("text-primary-container",on1);
          b.classList.toggle("text-outline-variant",!on1);
          if(ic)ic.style.fontVariationSettings=on1?"'FILL' 1":"'FILL' 0"
        })
      }
      paint(0);
      bs.forEach(function(b){
        surClic(b,function(){
          paint(+b.getAttribute("data-star"))
        })
      })
    });
    function fin(){
      etat.articlesPanier={};
      etat.pourboire=0;
      etat.telephone="";
      etat.commandeId=null;
      etat.mode="Sur place";
      allerA("accueil.html")
    }
    surClic($("#submit-rating-btn"),function(){
      afficherMessage("Merci pour votre avis !");
      setTimeout(fin,900)
    });
    setInterval(function(){
      secs--;
      if(ce)ce.textContent=Math.max(0,secs);
      if(secs<=0)securiser(fin)
    },1000)
  };
  // PAGE 13 – Écran cuisine : bons Nouveaux / En préparation / Prêts.
  pages.cuisine=function(){
    var cols=$$("h2").filter(function(h){
      return /Nouveaux|En préparation|Prêts/.test(h.textContent)
    }).map(function(h){
      var c=h.parentNode;
      while(c&&!Array.prototype.some.call(c.parentNode.children,function(x){
        return x.tagName==="ARTICLE"
      }))c=c.parentNode;
      var a=c&&c.parentNode&&c.parentNode.querySelector("article");
      return{
        col:c&&c.parentNode,cls:a?a.className:"",h:h
      }
    });
    var keys=["nouveau","prep","pret"];
    function remain(o){
      return Math.ceil((o.finPreparation-Date.now())/1000)
    }
    function chip(o){
      if(o.statut!=="prep")return"";
      var r=remain(o);
      return(r<0?"+":"")+completerZeros(Math.floor(Math.abs(r)/60),2)+":"+completerZeros(Math.abs(r)%60,2)
    }
    function draw(){
      cols.forEach(function(c,i){
        if(!c.col)return;
        $$("article",c.col).forEach(function(a){
          a.remove()
        });
        var L=etat.commandes.filter(function(o){
          return o.statut===keys[i]
        });
        var cs=c.h.parentNode.parentNode&&$$("span",c.h.parentNode.parentNode).filter(function(s){
          return /bons?$/.test(s.textContent.trim())
        })[0];
        if(cs)cs.textContent=L.length+" bon"+(L.length>1?"s":"");
        L.forEach(function(o){
          var a=doc.createElement("article");
          a.className=c.cls;
          a.innerHTML='<div class="flex items-start justify-between"><div><span class="font-headline-lg text-headline-lg">Bon '+o.id+'</span> <span class="px-space-sm py-0.5 rounded-lg bg-primary-container text-on-primary-container font-label-sm">Table '+o.table+'</span><p class="font-body-sm text-body-sm">'+heureMinute(o.heureCreation)+' • '+o.mode+' • '+(o.moyen==="Espèces"?"Payé espèces":"Payé "+o.moyen)+'</p></div><span class="font-headline-md text-headline-md" data-tm="'+o.id+'">'+chip(o)+'</span></div><div class="py-space-md">'+o.lignes.map(function(l){
            return'<div class="p-space-md bg-surface-container-high rounded-lg mb-2"><span class="font-headline-md text-headline-md">'+l.quantite+'x '+l.nom+'</span>'+(l.note?'<div class="font-label-sm text-label-sm" style="color:#c62828;font-weight:800">'+l.note.toUpperCase()+'</div>':"")+'</div>'
          }).join("")+'</div>'+(o.statut==="pret"?'<button type="button" class="w-full h-14 rounded-xl bg-primary text-on-primary font-label-touch-lg">Servi</button>':'<button type="button" class="w-full h-14 rounded-xl bg-primary text-on-primary font-label-touch-lg">'+(o.statut==="nouveau"?"En préparation":"Prêt")+'</button>');
          surClic($("button",a),function(){
            if(o.statut==="nouveau"){
              o.statut="prep";
              o.finPreparation=Date.now()+o.dureeEstimee*6000
            }else if(o.statut==="prep")o.statut="pret";
            else o.statut="servi";
            sauvegarderEtat();
            draw()
          });
          c.col.appendChild(a)
        })
      })
    }
    draw();
    setInterval(function(){
      etat.commandes.forEach(function(o){
        var e=$('[data-tm="'+o.id+'"]');
        if(e&&o.statut==="prep"){
          e.textContent=chip(o);
          e.style.color=remain(o)<0?"#c62828":""
        }
      })
    },1000);
    var ck=$("#kds-clock");
    function clk(){
      if(ck){
        var d=new Date();
        ck.textContent=completerZeros(d.getHours(),2)+":"+completerZeros(d.getMinutes(),2)+":"+completerZeros(d.getSeconds(),2)
      }
    }
    clk();
    setInterval(clk,1000);
    var b=doc.createElement("a");
    b.href="menu.html";
    b.textContent="← Retour à la tablette client";
    b.setAttribute("style","position:fixed;left:16px;bottom:16px;z-index:60;background:#B4501E;color:#fff;padding:12px 18px;border-radius:12px;font:700 15px system-ui;text-decoration:none");
    doc.body.appendChild(b);
    var c=doc.createElement("a");
    c.href="admin.html";
    c.textContent="Tableau de bord administrateur";
    c.setAttribute("style","position:fixed;left:16px;bottom:72px;z-index:60;background:#fff;color:#B4501E;border:2px solid #B4501E;padding:10px 16px;border-radius:12px;font:700 14px system-ui;text-decoration:none");
    doc.body.appendChild(c)
  };
  // PAGE 14 – Tableau de bord administrateur (phase ultérieure : encore des chiffres d'exemple).
  pages.admin=function(){};
  // Démarrage : réglages communs, barre du haut, puis la fonction de la page courante.
  doc.addEventListener("DOMContentLoaded",function(){
    var pg=doc.body.getAttribute("data-page");
    securiser(initialiserCommun);
    if(["menu","plat","panier","paiement","reference","attente","suivi","recu"].indexOf(pg)>=0)securiser(creerBarreHaute);
    if(pages[pg])securiser(pages[pg]);
    sauvegarderEtat()
  });
})();