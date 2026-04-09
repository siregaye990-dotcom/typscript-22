/**
 * CODE 02 - COMPOSANT DE CLASSE EN TYPESCRIPT
 * =============================================
 * 
 * CONVERSION EFFECTUÉE:
 * 
 * AVANT (JavaScript):
 * - class Counter extends Component { ... }
 * - Pas de typage du state
 * - Pas de vérification de type pour les propriétés et méthodes
 * - Risques d'erreurs silencieuses
 * 
 * APRÈS (TypeScript):
 * 1. Création d'une interface "CounterState" pour le state
 * 2. Typage de la classe: Component<{}, CounterState>
 *    - Premier paramètre {} = pas de props
 *    - Deuxième paramètre CounterState = type du state
 * 3. Typage explicite des propriétés et méthodes
 * 4. Typage de l'événement onClick: React.MouseEvent<HTMLButtonElement>
 * 
 * AVANTAGES:
 * - Accès sécurisé aux propriétés du state
 * - Vérification des types à la compilation
 * - Meilleure performance (pas d'erreurs runtime)
 * - Code plus maintenable et documenté
 */

import React, { Component } from 'react';

/**
 * Interface définissant la structure du state du composant Counter
 * 'count' : number - le compteur actuel
 */
interface CounterState {
  count: number;
}

/**
 * Composant de classe qui gère un compteur
 * 
 * EXPLICATION DU TYPAGE:
 * - Component<{}, CounterState> signifie:
 *   - {} : pas de props (pas de paramètres externes)
 *   - CounterState : le type du state interne
 */
class Counter extends Component<{}, CounterState> {
  /**
   * Initialisation du state dans le constructeur
   */
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  /**
   * Méthode pour incrémenter le compteur
   * 
   * @param event - L'événement de clic du bouton
   * 
   * EXPLICATIONS:
   * - React.MouseEvent<HTMLButtonElement> : type de l'événement
   * - HTMLButtonElement : spécifie que c'est un bouton
   * - this.setState() : met à jour le state et re-render le composant
   * - Utilisation d'une arrow function pour conserver le contexte 'this'
   */
  increment = (event: React.MouseEvent<HTMLButtonElement>): void => {
    // Empêcher le comportement par défaut du bouton
    event.preventDefault();

    // Mettre à jour le state de manière sécurisée
    this.setState((prevState: CounterState) => ({
      count: prevState.count + 1,
    }));
  };

  /**
   * Méthode de rendu du composant
   * 
   * @returns JSX.Element - L'interface utilisateur du compteur
   */
  render(): JSX.Element {
    return (
      <div className="counter-container">
        <h2 className="counter-title">Compteur ⏱️</h2>
        
        <div className="counter-display">
          <p className="counter-label">Nombre de clics:</p>
          <p className="counter-value">{this.state.count}</p>
        </div>

        <button 
          onClick={this.increment}
          className="counter-button"
          type="button"
          aria-label="Incrémenter le compteur"
        >
          ➕ Incrémenter
        </button>

        <p className="counter-info">
          Cliquez sur le bouton pour augmenter le compteur
        </p>
      </div>
    );
  }
}

export default Counter;
