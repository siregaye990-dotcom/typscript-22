/**
 * CODE 01 - COMPOSANT FONCTIONNEL EN TYPESCRIPT
 * ================================================
 * 
 * CONVERSION EFFECTUÉE:
 * 
 * AVANT (JavaScript):
 * - const Greeting = ({ name }) => { return ... }
 * - Pas de typage des props
 * - Syntaxe dangereuse sans vérification de type
 * 
 * APRÈS (TypeScript):
 * 1. Création d'une interface "GreetingProps" pour typer les props
 * 2. Spécification du type de retour du composant (React.FC<GreetingProps>)
 * 3. Utilisation de React.FC (Functional Component) pour la typage complet
 * 4. La prop 'name' est maintenant typée comme string
 * 
 * AVANTAGES DU TYPAGE:
 * - Autocomplétion dans l'IDE
 * - Détection d'erreurs à la compilation
 * - Meilleure documentation du code
 * - Facilite la maintenance et le refactoring
 */

import React from 'react';

/**
 * Interface définissant les props du composant Greeting
 * 'name' : string - le nom de la personne à saluer
 */
interface GreetingProps {
  name: string;
}

/**
 * Composant fonctionnel qui affiche un message de salutation
 * 
 * @param props - Les props du composant
 * @param props.name - Le nom de la personne à saluer
 * @returns JSX.Element - Un élément div contenant le message de salutation
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return (
    <div className="greeting-container">
      <h2 className="greeting-text">Bonjour, {name} ! 👋</h2>
      <p className="greeting-description">
        Bienvenue dans ce composant React TypeScript
      </p>
    </div>
  );
};

export default Greeting;
