import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-ingenieur-embarque",
  title: "Cabinet de recrutement ingénieur embarqué · Azerit",
  desc: "Cabinet de recrutement d'ingénieurs logiciel embarqué : Linux embarqué, C et C++, temps réel. Nous cherchons ceux qui ont déjà livré un produit.",
  h1: ["Cabinet de recrutement d'", "ingénieurs embarqués", "."],
  lede: "Un bug embarqué ne se corrige pas d'un clic. Nous cherchons ceux qui ont déjà livré un produit qui tourne chez ses utilisateurs.",
  body: `
## Quel ingénieur embarqué vous faut-il ?

- **Le profil système :** l'image Linux, le noyau, les drivers, le démarrage sécurisé, les mises à jour sur le terrain.
- **Le profil applicatif :** les fonctions du produit en C ou C++, les protocoles, les échanges avec les capteurs.
- **Le profil temps réel :** des microcontrôleurs, un RTOS, des délais à tenir à chaque fois.

Une seule annonce demande souvent les trois. Très peu de gens les font bien, et ceux-là ont le choix. Mieux vaut décider lequel vous manque.

## Ce que demandent les employeurs

:: Part des offres de logiciel embarqué qui citent chaque sujet, en Île-de-France
:: C++ | 53
:: Linux | 53
:: Python | 38
:: Temps réel (RTOS) | 25
:: Yocto | 13
:: Rust | 10

Ces chiffres portent sur 68 offres de 51 employeurs, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). Huit offres seulement affichent un salaire : trop peu pour en tirer une fourchette.

## Peu de code public, mais il compte

Sur notre recherche en Linux embarqué, 8 profils sur 34 avaient un compte GitHub. Le reste du travail est dans des produits fermés, et c'est normal.

Nous partons donc du parcours : quel produit, à combien d'exemplaires, et qui l'a porté jusqu'au bout. Et quand une trace publique existe, elle vaut cher : un correctif accepté dans le noyau Linux, Yocto, Buildroot ou Zephyr a été relu par des gens difficiles.

## Ce que nous demandons avant de vous les présenter

- **Le produit livré.** Ce qui était à eux, et ce qui venait d'un fournisseur.
- **La mise au point d'une carte neuve.** Ce qui ne démarrait pas, et comment ils l'ont trouvé.
- **Les mises à jour.** Ce qui se passe quand l'une d'elles échoue chez un client.

## Comment ça se passe

1. **Un premier appel.** Votre produit, votre carte, et où vous en êtes.
2. **La recherche.** Les entreprises qui fabriquent des produits proches, et les projets open source du domaine.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

En CDI, chez vous. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur), le guide complet.
- [Combien de temps pour recruter](/blog/delai-recrutement-developpeur) : les délais étape par étape.
`,
  faq: [],
};

export default role;
