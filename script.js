class Personne {
    constructor(nom, age) {
        this.nom = nom;
        this.age = age;
    }

    sePresenter () {
        console.log(`Bonjour, je m'appelle ${this.nom} et j'ai ${this.age} ans.`);
    }
}

const personne1 = new Personne("Alice", 30);
const personne2 = new Personne("Bob", 25);
personne1.sePresenter();
personne2.sePresenter();


class Rectangle {
    constructor(largeur, longueur) {
        this.largeur = largeur;
        this.longueur = longueur;
    }

    calculerSurface() {
        console.log(`La surface du rectangle est : ${this.largeur} * ${this.longueur} = et le résultat est : ${this.largeur * this.longueur} `);
    }

    calculerPerimetre() {
        console.log(`Le périmètre du rectangle est : (${this.largeur} + ${this.longueur})* 2 = et le résultat est : ${(this.largeur + this.longueur) * 2} `);
    }
}

const rectangle1 = new Rectangle(5, 10);
rectangle1.calculerSurface();


rectangle1.calculerPerimetre();

class Animal {
    constructor(nom) {
        this.nom = nom;
    }

    parler() {
        console.log(`Le ${this.nom} fait du bruit.`);
    }
}

const animal1 = new Animal("chien");
animal1.parler();
const animal2 = new Animal("chat");
animal2.parler();

class chat {
    constructor(nom) {
        this.nom = nom;
    }

    parler() {
        console.log(`Le ${this.nom} dit "Miaou".`);
    }
}

const chat1 = new chat("Boulie");
chat1.parler();

class compteBancaire {
    #Solde=0;
    constructor(Solde) {
        this.Solde = Solde;
    }

    deposer(montant) {
        this.total = this.Solde + montant;
        console.log(`Vous avez déposer ${montant} FCFA; votre nouveau solde est de ${this.total}`);
    }
    retirer(montant) {
        if (montant > this.Solde) {
            console.log(`Fonds insuffisants. Vous ne pouvez pas retirer ce montant. Votre solde actuel est de ${this.Solde} FCFA.`);
        } else {
            console.log(`Vous avez retirer un montant de ${montant} FCFA; votre nouveau solde est de ${this.Solde - montant} FCFA. `);
        }
    }

}

const compte1 = new compteBancaire(1000);
compte1.deposer(500);

const homme1 = new compteBancaire(500000);
homme1.retirer(250000);
const homme2 = new compteBancaire(500000);
homme2.retirer(320000);
const homme3 = new compteBancaire(500000);
homme3.retirer(510000);

class Etudiant {
    constructor(nom, moyenne) {
        this.nom = nom;
        this.moyenne = moyenne;
    }

    estAdmis() {
        if (this.moyenne >= 10) {
            console.log(`${this.nom} est admis avec une moyenne de ${this.moyenne}.`);
        }
        else {
            console.log(`Désole notre très chers ${this.nom} vous n'avez pas réunit la moyenne supérieure ou egale à 10. Votre moyenne est de ${this.moyenne}.`);
        }
    }
}

const etudiant1 = new Etudiant ("Golou", 9.99);
etudiant1.estAdmis();
const etudiant2 = new Etudiant ("Holonon", 10);
etudiant2.estAdmis();
const etudiant3 = new Etudiant ("John", 15);
etudiant3.estAdmis();
const etudiant4 = new Etudiant ("Salo", 8);
etudiant4.estAdmis();


class Produit {
    constructor(id, nom, prix, stock) {
        this.id = id;
        this.nom = nom;
        this.prix = prix;
        this.stock = stock;
    }

    vendre(qte) {
        if (qte > this.stock) {
            console.log(`Stock insuffisant pour vendre ${qte} unités de ${this.nom}. Stock actuel : ${this.stock}.`);
        } else {
            console.log(`Vente de ${qte} unités de ${this.nom} réussie. Stock restant : ${this.stock - qte}.`);
        }
    }
}

const produit1 = new Produit(1, "Samsung S25", 500000, 10);
produit1.vendre(4);
const produit2 = new Produit(2, "Iphone 17pro max", 700000, 5);
produit2.vendre(6);




class inventaire {
    constructor() {
        this.produits = [];
    }

    ajouterProduit(produit) {
        this.produits.push(produit);
        console.log(`Produit ${produit.nom} ajouté à l'inventaire.`);
    }

    supprimerProduit(produit) {
        const index = this.produits.indexOf(produit);
        if (index > -1) {
            this.produits.splice(index, 1);
            console.log(`Produit ${produit.nom} supprimé de l'inventaire.`);
        } else {
            console.log(`Produit ${produit.nom} non trouvé dans l'inventaire.`);
        }
    }
}    

const inventaire1 = new inventaire();
inventaire1.ajouterProduit(produit1);
inventaire1.ajouterProduit(produit2);
