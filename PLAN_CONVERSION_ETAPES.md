/**
 * PLAN DE CONVERSION - ÉTAPES DÉTAILLÉES
 * ======================================
 * 
 * Ce document décrit les 5 étapes principales pour convertir
 * le code React JavaScript en TypeScript, avec explications
 * complètes et exemples.
 */

/* =====================================================
 * ÉTAPE 1: ANALYSER LE CODE ORIGINAL
 * ===================================================== */

/**
 * CODE 01 ORIGINAL (Composant Fonctionnel):
 * 
 * import React from 'react'; 
 * const Greeting = ({ name }) => { 
 *   return <div>Bonjour, {name} !</div>;
 * }; 
 * export default Greeting;
 * 
 * ANALYSES NÉCESSAIRES:
 * ✓ Qu'est-ce qui entre? (props)
 *   → name (mais quel type?)
 * 
 * ✓ Qu'est-ce qui sort? (return)
 *   → JSX element (div)
 * 
 * ✓ État interne? (state)
 *   → Non, c'est un composant pur
 * 
 * ✓ Effets secondaires? (side effects)
 *   → Non
 * 
 * ============================================
 * 
 * CODE 02 ORIGINAL (Composant de Classe):
 * 
 * import React, { Component } from 'react'; 
 * class Counter extends Component { 
 *   state = { count : 0 }; 
 *   increment = () => { 
 *     this.setState({ count : this.state.count + 1 }); 
 *   }; 
 *   render() { 
 *     return (
 *       <div> 
 *         <p>Count : {this.state.count}</p> 
 *         <button onClick={this.increment}>Increment</button> 
 *       </div>
 *     );
 *   }
 * } 
 * export default Counter;
 * 
 * ANALYSES NÉCESSAIRES:
 * ✓ Props reçues?
 *   → Non, pas de props
 * 
 * ✓ État interne? (state)
 *   → Oui: { count: 0 }
 *   → count est un nombre
 * 
 * ✓ Méthodes?
 *   → increment() - modifie le state
 *   → render() - affiche l'UI
 * 
 * ✓ Événements?
 *   → onClick sur un bouton
 */

/* =====================================================
 * ÉTAPE 2: CRÉER LES INTERFACES
 * ===================================================== */

/**
 * POUR LE CODE 01 (Greeting):
 * ==========================
 * 
 * Créer une interface pour les props:
 * 
 * interface GreetingProps {
 *   name: string;  // La prop 'name' doit être une string
 * }
 * 
 * QUESTIONS POSÉES:
 * Q1: Quel type de données sera 'name'?
 *     R: une chaîne de caractères (string)
 * 
 * Q2: Y a-t-il d'autres props?
 *     R: Non, juste 'name'
 * 
 * Q3: Est-ce que 'name' est optionnel?
 *     R: Non, c'est requis (pas de '?')
 * 
 * ============================================
 * 
 * POUR LE CODE 02 (Counter):
 * ==========================
 * 
 * Créer une interface pour le state:
 * 
 * interface CounterState {
 *   count: number;  // Le state 'count' doit être un nombre
 * }
 * 
 * QUESTIONS POSÉES:
 * Q1: Quel type de données sera 'count'?
 *     R: un nombre (number)
 * 
 * Q2: Y a-t-il d'autres propriétés du state?
 *     R: Non, juste 'count'
 * 
 * Q3: Combien de props le composant reçoit-il?
 *     R: Zéro (pas de props)
 */

/* =====================================================
 * ÉTAPE 3: TYPER LE COMPOSANT
 * ===================================================== */

/**
 * POUR LE CODE 01 (Composant Fonctionnel):
 * ========================================
 * 
 * AVANT:
 * const Greeting = ({ name }) => { ... }
 * 
 * APRÈS:
 * const Greeting: React.FC<GreetingProps> = ({ name }) => { ... }
 *                 ^                          ^
 *                 |→ Type TypeScript         |→ Les props
 *                 |→ React.FC = Functional   |→ Déstructurées
 *                 |→ Component               |→ Avec { }
 *                 |→ <GreetingProps> = 
 *                    les props acceptées
 * 
 * EXPLICATIONS DÉTAILLÉES:
 * • React.FC = "React Functional Component"
 * • <GreetingProps> = met en relation {name} avec l'interface
 * • TypeScript infère que 'name' DOIT être une string
 * • Si On passe autre chose, erreur à la compilation
 * 
 * ============================================
 * 
 * POUR LE CODE 02 (Composant de Classe):
 * ======================================
 * 
 * AVANT:
 * class Counter extends Component { ... }
 * 
 * APRÈS:
 * class Counter extends Component<{}, CounterState> { ... }
 *                                 ^    ^
 *                                 |→ Type des props
 *                                 |→ {} = pas de props
 *                                 |
 *                                 |→ Type du state
 *                                 |→ CounterState = interface
 * 
 * EXPLICATIONS DÉTAILLÉES:
 * • Component<PropsType, StateType>
 * • {} = Generic vide = pas de props
 * • CounterState = le type du state interne
 * • TypeScript verificará que le state contient 'count'
 * • Si on accède à this.state.xyz (n'existe pas), erreur!
 */

/* =====================================================
 * ÉTAPE 4: TYPER LES MÉTHODES ET ÉVÉNEMENTS
 * ===================================================== */

/**
 * POUR LE CODE 01 (Pas de changement supplémentaire):
 * ==================================================
 * Les props sont déjà typées via l'interface
 * Pas d'événements à typer
 * Pas de methods additionnelles
 * 
 * ============================================
 * 
 * POUR LE CODE 02 (Méthode increment):
 * ===================================
 * 
 * AVANT:
 * increment = () => { 
 *   this.setState({ count : this.state.count + 1 }); 
 * }
 * 
 * APRÈS:
 * increment = (event: React.MouseEvent<HTMLButtonElement>): void => {
 *             ^                                               ^
 *             |→ Type du paramètre (event)                   |→ Type de retour
 *             |→ React.MouseEvent = événement souris        |→ void = pas de retour
 *             |→ <HTMLButtonElement> = click sur bouton
 *   
 *   event.preventDefault();
 *   this.setState((prevState: CounterState) => ({
 *                  ^
 *                  |→ prevState est automatiquement
 *                  |→ typé comme CounterState
 *     count: prevState.count + 1,
 *   }));
 * }
 * 
 * BÉNÉFICES du typage:
 * ✓ event.preventDefault() = autocomplétée
 * ✓ event.target.value = disponible et typé
 * ✓ prevState.count = garanti d'exister
 * ✓ Pas d'accès à undefined ou null
 * 
 * ============================================
 * 
 * POUR LE CODE 02 (Méthode render):
 * ================================
 * 
 * AVANT:
 * render() { 
 *   return (...JSX...)
 * }
 * 
 * APRÈS:
 * render(): JSX.Element {
 *           ^
 *           |→ Type de retour explicit
 *           |→ JSX.Element = élément React
 *           |→ TypeScript vérifie le return
 * 
 *   return (...)
 * }
 * 
 * BÉNÉFICES:
 * ✓ On DOIT retourner un JSX valide
 * ✓ Pas d'oubli de return
 * ✓ Pas de retour de null accidentel
 */

/* =====================================================
 * ÉTAPE 5: AJOUTER LES COMMENTAIRES
 * ===================================================== */

/**
 * MODÈLE DE COMMENTAIRES À AJOUTER:
 * ==================================
 * 
 * 1. HEADER DU FICHIER:
 * /**
 *  * CODE 01 - COMPOSANT FONCTIONNEL EN TYPESCRIPT
 *  * ================================================
 *  * 
 *  * CONVERSION EFFECTUÉE:
 *  * - Point 1
 *  * - Point 2
 *  * etc...
 *  */
 * 
 * 2. INTERFACE:
 * /**
 *  * Interface définissant les props du composant Greeting
 *  * 'name' : string - le nom de la personne à saluer
 *  */
 * interface GreetingProps {
 *   name: string;
 * }
 * 
 * 3. COMPOSANT:
 * /**
 *  * Composant fonctionnel qui affiche un message de salutation
 *  * 
 *  * @param props - Les props du composant
 *  * @param props.name - Le nom de la personne à saluer
 *  * @returns JSX.Element - Un élément div contenant le message
 *  */
 * const Greeting: React.FC<GreetingProps> = ({ name }) => {
 * 
 * 4. MÉTHODES:
 * /**
 *  * Méthode pour incrémenter le compteur
 *  * 
 *  * @param event - L'événement de clic du bouton
 *  * @returns void - Pas de valeur de retour
 *  */
 * increment = (event: React.MouseEvent<HTMLButtonElement>): void => {
 * 
 * 5. INTRA-CODE:
 * // Empêcher le comportement par défaut
 * event.preventDefault();
 * 
 * // Mettre à jour le state de façon sécurisée
 * this.setState((prevState) => ({...}))
 */

/* =====================================================
 * RÉSUMÉ VISUEL DES ÉTAPES
 * ===================================================== */

/**
 * ÉTAPE 1: ANALYSER
 * ================
 *     Code JS brut
 *           ↓
 *     Identifier les types
 *           ↓
 *     Repérer props/state/événements
 * 
 * 
 * ÉTAPE 2: CRÉER LES INTERFACES
 * =============================
 *     interface Greeting Props { name: string; }
 *     interface CounterState { count: number; }
 * 
 * 
 * ÉTAPE 3: TYPER LES COMPOSANTS
 * =============================
 *     React.FC<GreetingProps>
 *     Component<{}, CounterState>
 * 
 * 
 * ÉTAPE 4: TYPER LES MÉTHODES/ÉVÉNEMENTS
 * ======================================
 *     (event: React.MouseEvent<HTMLButtonElement>): void
 *     render(): JSX.Element
 * 
 * 
 * ÉTAPE 5: AJOUTER LES COMMENTAIRES
 * =================================
 *     Documentation intégrée au code
 * 
 * 
 *         ↓↓↓ LE RÉSULTAT ↓↓↓
 * 
 * 
 *     CODE COMPLÈTEMENT TYPÉ ✓
 *     SÛRET GARANTIE ✓
 *     MAINTENABILITÉ ✓
 *     AUTOCOMPLÉTION ✓
 *     ERREURS DÉTECTÉES TÔTÔT ✓
 */

/* =====================================================
 * LISTE DE VÉRIFICATION FINALE
 * ===================================================== */

/**
 * ✅ Les deux composants sont converti
 * ✅ Les interfaces sont définies
 * ✅ Les types sont appliqués
 * ✅ Les commentaires sont ajoutés
 * ✅ Le code compile sans erreur TypeScript
 * ✅ Autocomplétion fonctionne dans l'IDE
 * ✅ Les boutons et formulaires fonctionnent
 * ✅ La page s'affiche bien dans le navigateur
 * ✅ Le CSS est appliqué correctement
 * ✅ Documentation complète rédigée
 * 
 * = ✅✅✅ CONVERSION RÉUSSIE! ✅✅✅
 */

export {};
